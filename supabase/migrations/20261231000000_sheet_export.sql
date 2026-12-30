-- Lets the server read bookings for the owner's Google Sheet (api/sheet-export.js).
-- Safe to run more than once.
create or replace function public.api_export_bookings() returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(b) order by b.created_at, b.id), '[]'::jsonb)
  from public.bookings b
  where b.status <> 'Awaiting Payment' -- started on Paystack but not paid
$$;

revoke execute on function public.api_export_bookings() from public, anon, authenticated;
grant execute on function public.api_export_bookings() to service_role;
