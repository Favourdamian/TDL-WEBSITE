-- Where visitors come from (TikTok, Instagram...) and the hours they visit, for the Visitors tab.
-- Safe to run more than once. Needs 20261231120000_visits.sql first.

alter table public.visits
  add column if not exists source text, -- empty for visits from before this was counted
  add column if not exists hours integer not null default 0; -- one bit per hour of the day, Lagos time

-- The same as the older version, and also notes the source and the hour
create or replace function public.api_track_visit(p_visitor text, p_open boolean, p_source text) returns void
language sql security definer set search_path = '' as $$
  insert into public.visits as v (day, visitor, opens, source, hours)
  values (
    (now() at time zone 'Africa/Lagos')::date, p_visitor, 1, p_source,
    1 << extract(hour from now() at time zone 'Africa/Lagos')::integer
  )
  on conflict (day, visitor) do update set
    opens = v.opens + p_open::integer,
    last_seen = now(),
    -- The first app or website that brought them that day
    source = case when v.source is null or v.source = 'direct' then excluded.source else v.source end,
    hours = v.hours | excluded.hours
$$;

-- People per source and per hour, over the last p_days days
create or replace function public.owner_visitor_habits(p_days integer) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare first_day date := (now() at time zone 'Africa/Lagos')::date - p_days + 1;
begin
  if not public.is_admin() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'since', (select min(day) from public.visits where source is not null),
    'sources', (
      select coalesce(jsonb_agg(jsonb_build_object('source', s.source, 'visitors', s.visitors) order by s.visitors desc, s.source), '[]'::jsonb)
      from (
        select source, count(distinct visitor) as visitors
        from public.visits where day >= first_day and source is not null group by source
      ) s
    ),
    'hours', (
      select jsonb_agg((select count(*) from public.visits v where v.day >= first_day and (v.hours >> h) & 1 = 1) order by h)
      from generate_series(0, 23) h
    )
  );
end $$;

revoke execute on function public.api_track_visit(text, boolean, text) from public, anon, authenticated;
revoke execute on function public.owner_visitor_habits(integer) from public, anon, authenticated;
grant execute on function public.api_track_visit(text, boolean, text) to service_role;
grant execute on function public.owner_visitor_habits(integer) to authenticated;
