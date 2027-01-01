-- Lets the owner record money a client paid on top of what was asked for.
-- Safe to run more than once.
alter table public.bookings
  add column if not exists extra_paid integer not null default 0 check (extra_paid >= 0),
  add column if not exists extra_method text check (extra_method in ('Cash', 'Transfer'));

grant update (extra_paid, extra_method) on public.bookings to authenticated;
