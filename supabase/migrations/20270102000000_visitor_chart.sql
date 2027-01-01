-- Day-by-day numbers for the graph in the owner portal's Visitors tab.
-- Safe to run more than once. Needs 20261231120000_visits.sql first.

-- Numbers for the last p_days days, today included, and for the same number of days before that.
-- Days before counting began are left out, so they never look like days with no visitors.
create or replace function public.owner_visitor_chart(p_days integer) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'Africa/Lagos')::date;
  since date := (select min(day) from public.visits);
  first_day date := greatest(today - p_days + 1, since);
  days integer := today - first_day + 1;
begin
  if not public.is_admin() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  if since is null then -- nobody counted yet
    return jsonb_build_object('now', 0, 'since', null, 'days', '[]'::jsonb, 'total', null, 'before', null);
  end if;
  return (
    with first_visits as (
      select visitor, min(day) as day from public.visits group by visitor
    ),
    -- People who booked are counted once per phone number
    booked as (
      select (created_at at time zone 'Africa/Lagos')::date as day,
        coalesce(nullif(right(regexp_replace(client_phone, '\D', '', 'g'), 10), ''), id) as person
      from public.bookings
      where status <> 'Awaiting Payment' -- started on Paystack but not paid
    ),
    spans as (
      select 'day' as kind, d::date as from_day, d::date as to_day
      from generate_series(first_day::timestamp, today::timestamp, interval '1 day') d
      union all select 'total', first_day, today
      union all select 'before', first_day - days, first_day - 1 where first_day - days >= since
    ),
    counted as (
      select s.kind, s.from_day, jsonb_build_object(
        'day', s.from_day,
        'visitors', (select count(distinct visitor) from public.visits where day between s.from_day and s.to_day),
        'fresh', (select count(*) from first_visits where day between s.from_day and s.to_day),
        'opens', (select coalesce(sum(opens), 0) from public.visits where day between s.from_day and s.to_day),
        'booked', (select count(distinct person) from booked where day between s.from_day and s.to_day)
      ) as numbers
      from spans s
    )
    select jsonb_build_object(
      'now', (select count(distinct visitor) from public.visits where last_seen > now() - interval '2 minutes'),
      'since', since,
      'days', (select coalesce(jsonb_agg(numbers order by from_day), '[]'::jsonb) from counted where kind = 'day'),
      'total', (select numbers from counted where kind = 'total'),
      'before', (select numbers from counted where kind = 'before')
    )
  );
end $$;

revoke execute on function public.owner_visitor_chart(integer) from public, anon, authenticated;
grant execute on function public.owner_visitor_chart(integer) to authenticated;
