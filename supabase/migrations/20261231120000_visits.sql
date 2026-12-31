-- Counts website visitors for the owner portal's Visitors tab.
-- Safe to run more than once.

-- One row per visitor per day (Lagos time). "visitor" is a random code made by the browser,
-- so nothing here says who the person is.
create table if not exists public.visits (
  day date not null,
  visitor text not null,
  opens integer not null default 0,
  last_seen timestamptz not null default now(),
  primary key (day, visitor)
);
create index if not exists visits_last_seen_idx on public.visits (last_seen);

alter table public.visits enable row level security;
revoke all on public.visits from public, anon, authenticated;

-- Called when the site opens (p_open true) and every minute while it stays on screen
create or replace function public.api_track_visit(p_visitor text, p_open boolean) returns void
language sql security definer set search_path = '' as $$
  insert into public.visits as v (day, visitor, opens)
  values ((now() at time zone 'Africa/Lagos')::date, p_visitor, 1)
  on conflict (day, visitor) do update
    set opens = v.opens + p_open::integer, last_seen = now()
$$;

-- Numbers for the portal. People who booked are counted once per phone number.
create or replace function public.owner_visitor_stats() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare today date := (now() at time zone 'Africa/Lagos')::date;
begin
  if not public.is_admin() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'now', (select count(distinct visitor) from public.visits where last_seen > now() - interval '2 minutes'),
    'since', (select min(day) from public.visits),
    'periods', (
      select jsonb_agg(jsonb_build_object(
        'label', p.label,
        'visitors', (select count(distinct visitor) from public.visits where day >= p.first_day),
        'opens', (select coalesce(sum(opens), 0) from public.visits where day >= p.first_day),
        'booked', (
          select count(distinct coalesce(nullif(right(regexp_replace(client_phone, '\D', '', 'g'), 10), ''), id))
          from public.bookings
          where status <> 'Awaiting Payment' -- started on Paystack but not paid
            and (created_at at time zone 'Africa/Lagos')::date >= p.first_day
        )
      ) order by p.first_day desc)
      from (values
        ('Today', today), ('Last 7 days', today - 6), ('Last 30 days', today - 29), ('All time', '2000-01-01'::date)
      ) as p(label, first_day)
    )
  );
end $$;

revoke execute on function public.api_track_visit(text, boolean) from public, anon, authenticated;
revoke execute on function public.owner_visitor_stats() from public, anon, authenticated;
grant execute on function public.api_track_visit(text, boolean) to service_role;
grant execute on function public.owner_visitor_stats() to authenticated;
