-- The Damian Label: database schema and access rules.
-- Visitors never talk to the database. They go through the server functions in api/,
-- which use the secret key. Only accounts listed in public.admins can read or change data.

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.promo_codes (
  code text primary key check (code = upper(code)),
  type text not null check (type in ('percent', 'fixed')),
  value integer not null check (value > 0 and (type = 'fixed' or value <= 100)),
  name text not null,
  single_use boolean not null default true,
  expires_at timestamptz, -- empty = never expires
  created_at timestamptz not null default now()
);

create table public.bookings (
  id text primary key,
  created_at timestamptz not null default now(),
  client_name text not null,
  client_email text not null default '',
  client_phone text not null default '',
  client_instagram text not null default 'None',
  delivery_mode text not null default '',
  service_name text not null,
  service_price integer not null default 0 check (service_price >= 0),
  addons jsonb not null default '[]'::jsonb,
  addons_total integer not null default 0 check (addons_total >= 0),
  discount_total integer not null default 0 check (discount_total >= 0),
  promo_code text references public.promo_codes (code),
  final_total integer not null default 0 check (final_total >= 0),
  deposit_paid integer not null default 0 check (deposit_paid >= 0),
  due_at_salon integer not null default 0 check (due_at_salon >= 0),
  amount_paid_online integer not null default 0 check (amount_paid_online >= 0),
  payment_option text not null default 'deposit' check (payment_option in ('deposit', 'full')),
  payment_method text not null default 'bank_transfer' check (payment_method in ('paystack', 'bank_transfer')),
  payment_status text not null default '',
  payment_reference text unique,
  stylist_name text not null default 'TDL Studio',
  date date not null,
  time text not null,
  notes text not null default 'None',
  -- 'Awaiting Payment' = sent to Paystack, money not verified yet
  status text not null default 'Pending Verification'
    check (status in ('Awaiting Payment', 'Pending Verification', 'Confirmed', 'Declined')),
  verified_at timestamptz,
  declined_at timestamptz,
  balance_paid boolean not null default false,
  balance_paid_amount integer not null default 0 check (balance_paid_amount >= 0),
  balance_method text check (balance_method in ('Cash', 'Transfer')),
  balance_paid_at timestamptz,
  service_completed boolean not null default false,
  completed_at timestamptz
);
create index bookings_created_at_idx on public.bookings (created_at desc);
create index bookings_promo_code_idx on public.bookings (promo_code) where promo_code is not null;

-- Always exactly one row (id = 1)
create table public.studio_settings (
  id integer primary key default 1 check (id = 1),
  availability jsonb not null,
  bank_details jsonb not null,
  email_enabled boolean not null default true,
  owner_email text not null default ''
);
insert into public.studio_settings (availability, bank_details) values (
  '{"workingDays":[1,2,3,4,5,6],"blockedDates":[],"acceptingOrders":true,"customNotice":"Studio open Monday - Saturday. Ago Palace Way, Lagos."}',
  '{"bankName":"Moniepoint MFB","accountName":"THE DAMIAN LABEL","accountNumber":"8100024096"}'
);

create table public.rate_limits (
  key text primary key,
  hits integer not null,
  resets_at timestamptz not null
);

-- ---------------------------------------------------------------- access rules

create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;

alter table public.admins enable row level security;
alter table public.promo_codes enable row level security;
alter table public.bookings enable row level security;
alter table public.studio_settings enable row level security;
alter table public.rate_limits enable row level security;

revoke all on public.admins, public.promo_codes, public.bookings, public.studio_settings, public.rate_limits
  from public, anon, authenticated;

grant select, insert, delete on public.bookings to authenticated;
-- The owner can move an order through its stages but not rewrite what was ordered or charged
grant update (
  status, payment_status, verified_at, declined_at,
  balance_paid, balance_paid_amount, balance_method, balance_paid_at,
  service_completed, completed_at
) on public.bookings to authenticated;
grant select on public.studio_settings to authenticated;
grant update (availability, bank_details, email_enabled, owner_email) on public.studio_settings to authenticated;

create policy "owner manages bookings" on public.bookings
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "owner manages settings" on public.studio_settings
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------- server-only functions (api/)

-- Counts a hit; returns false once the caller is over the limit
create function public.api_rate_limit(p_key text, p_max integer, p_seconds integer) returns boolean
language plpgsql security definer set search_path = ''
as $$
declare n integer;
begin
  delete from public.rate_limits where resets_at < now();
  insert into public.rate_limits as r (key, hits, resets_at)
    values (p_key, 1, now() + make_interval(secs => p_seconds))
    on conflict (key) do update set hits = r.hits + 1
    returning hits into n;
  return n <= p_max;
end $$;

create function public.api_get_settings() returns jsonb
language sql stable security definer set search_path = ''
as $$ select to_jsonb(s) from public.studio_settings s where id = 1 $$;

create function public.api_count_owners() returns integer
language sql stable security definer set search_path = ''
as $$ select count(*)::integer from public.admins $$;

create function public.api_create_promo(p_code text, p_type text, p_value integer, p_name text, p_days integer) returns void
language sql security definer set search_path = ''
as $$
  insert into public.promo_codes (code, type, value, name, expires_at)
  values (p_code, p_type, p_value, p_name, now() + make_interval(days => p_days))
$$;

-- Returns the code only if it can still be used. A single-use code is taken by any booking that
-- was not declined. An unpaid Paystack checkout holds it for 30 minutes, then releases it.
create function public.api_get_promo(p_code text) returns jsonb
language sql volatile security definer set search_path = ''
as $$
  select jsonb_build_object('code', p.code, 'type', p.type, 'value', p.value, 'name', p.name)
  from public.promo_codes p
  where p.code = p_code
    and (p.expires_at is null or p.expires_at > now())
    and not (p.single_use and exists (
      select 1 from public.bookings b
      where b.promo_code = p.code
        and b.status <> 'Declined'
        and (b.status <> 'Awaiting Payment' or b.created_at > now() - interval '30 minutes')
    ))
$$;

create function public.api_create_booking(p_booking jsonb) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare b public.bookings;
begin
  if p_booking ->> 'promo_code' is not null then
    -- The lock makes two bookings with the same code take turns, so only the first gets it
    perform 1 from public.promo_codes where code = p_booking ->> 'promo_code' for update;
    if public.api_get_promo(p_booking ->> 'promo_code') is null then
      raise exception 'promo code already used' using errcode = 'TDL01';
    end if;
  end if;

  insert into public.bookings (
    id, client_name, client_email, client_phone, client_instagram, delivery_mode,
    service_name, service_price, addons, addons_total, discount_total, promo_code, final_total,
    deposit_paid, due_at_salon, amount_paid_online, payment_option, payment_method,
    payment_status, payment_reference, date, time, notes, status
  )
  select
    x.id, x.client_name, x.client_email, x.client_phone, x.client_instagram, x.delivery_mode,
    x.service_name, x.service_price, x.addons, x.addons_total, x.discount_total, x.promo_code, x.final_total,
    x.deposit_paid, x.due_at_salon, x.amount_paid_online, x.payment_option, x.payment_method,
    x.payment_status, x.payment_reference, x.date, x.time, x.notes, x.status
  from jsonb_populate_record(null::public.bookings, p_booking) x
  returning * into b;
  return to_jsonb(b);
end $$;

create function public.api_get_booking(p_reference text) returns jsonb
language sql stable security definer set search_path = ''
as $$ select to_jsonb(b) from public.bookings b where payment_reference = p_reference $$;

-- Returns the booking only for the call that actually changed it, so the browser return
-- and the Paystack webhook can both arrive without sending duplicate emails
create function public.api_mark_paid(p_reference text, p_amount integer) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare b public.bookings;
begin
  update public.bookings set
    status = 'Pending Verification',
    payment_status = 'Paid Online (Paystack Verified - Awaiting Owner Confirmation)',
    amount_paid_online = p_amount
  where payment_reference = p_reference
    and payment_method = 'paystack'
    and status = 'Awaiting Payment'
    and p_amount >= deposit_paid
  returning * into b;
  if not found then return null; end if;
  return to_jsonb(b);
end $$;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function
  public.api_rate_limit(text, integer, integer),
  public.api_get_settings(),
  public.api_count_owners(),
  public.api_create_promo(text, text, integer, text, integer),
  public.api_get_promo(text),
  public.api_create_booking(jsonb),
  public.api_get_booking(text),
  public.api_mark_paid(text, integer)
to service_role;

-- Live order updates in the owner portal (still filtered by the policies above)
alter publication supabase_realtime add table public.bookings;
