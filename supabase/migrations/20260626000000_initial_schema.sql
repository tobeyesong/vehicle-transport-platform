create extension if not exists pgcrypto;

create type public.user_role as enum (
  'customer',
  'agent',
  'manager',
  'dealer',
  'admin'
);

create type public.quote_status as enum (
  'draft',
  'requested',
  'priced',
  'accepted',
  'expired',
  'cancelled'
);

create type public.shipment_status as enum (
  'quote_requested',
  'quote_sent',
  'booked',
  'pickup_scheduled',
  'in_transit',
  'delivery_scheduled',
  'delivered',
  'issue'
);

create type public.vehicle_condition as enum (
  'running',
  'inoperable',
  'modified'
);

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null check (type in ('customer', 'agency', 'dealer', 'carrier', 'internal')),
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text,
  role public.user_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organization_memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  role public.user_role not null,
  created_at timestamptz not null default now(),
  unique (organization_id, profile_id)
);

create table public.vehicle_profiles (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  owner_id uuid not null references public.profiles(id),
  nickname text not null,
  year integer not null check (year between 1900 and 2100),
  make text not null,
  model text not null,
  vin_last6 text check (vin_last6 is null or vin_last6 ~ '^[A-HJ-NPR-Z0-9]{6}$'),
  condition public.vehicle_condition not null default 'running',
  enclosed_required boolean not null default false,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid not null references public.profiles(id),
  vehicle_id uuid not null references public.vehicle_profiles(id),
  status public.quote_status not null default 'requested',
  origin_city text not null,
  origin_state char(2) not null,
  destination_city text not null,
  destination_state char(2) not null,
  ready_date date not null,
  target_delivery_date date,
  budget_cents integer check (budget_cents is null or budget_cents > 0),
  quoted_price_cents integer check (quoted_price_cents is null or quoted_price_cents > 0),
  notes text,
  hubspot_deal_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.shipments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid not null references public.profiles(id),
  quote_id uuid not null references public.quote_requests(id),
  vehicle_id uuid not null references public.vehicle_profiles(id),
  status public.shipment_status not null default 'booked',
  origin_city text not null,
  origin_state char(2) not null,
  destination_city text not null,
  destination_state char(2) not null,
  pickup_window_start timestamptz not null,
  pickup_window_end timestamptz not null,
  delivery_window_start timestamptz not null,
  delivery_window_end timestamptz not null,
  carrier_name text,
  carrier_phone text,
  latest_event text not null default 'Booked',
  price_cents integer not null check (price_cents > 0),
  stripe_payment_intent_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.shipment_events (
  id uuid primary key default gen_random_uuid(),
  shipment_id uuid not null references public.shipments(id) on delete cascade,
  actor_id uuid references public.profiles(id),
  status public.shipment_status not null,
  message text not null,
  occurred_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.payment_records (
  id uuid primary key default gen_random_uuid(),
  shipment_id uuid not null references public.shipments(id) on delete cascade,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  stripe_payment_intent_id text not null unique,
  amount_cents integer not null check (amount_cents > 0),
  status text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.crm_sync_jobs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  source_table text not null,
  source_id uuid not null,
  provider text not null default 'hubspot',
  provider_id text,
  status text not null default 'queued',
  error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index quote_requests_org_status_idx on public.quote_requests (organization_id, status, created_at desc);
create index shipments_org_status_idx on public.shipments (organization_id, status, created_at desc);
create index shipment_events_shipment_time_idx on public.shipment_events (shipment_id, occurred_at desc);
create index notifications_user_read_idx on public.notifications (user_id, read_at, created_at desc);
create index crm_sync_jobs_status_idx on public.crm_sync_jobs (status, created_at);

create or replace function public.current_org_ids()
returns setof uuid
language sql
security definer
set search_path = public
as $$
  select organization_id
  from public.organization_memberships
  where profile_id = auth.uid()
$$;

create or replace function public.current_user_is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  )
$$;

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.organization_memberships enable row level security;
alter table public.vehicle_profiles enable row level security;
alter table public.quote_requests enable row level security;
alter table public.shipments enable row level security;
alter table public.shipment_events enable row level security;
alter table public.notifications enable row level security;
alter table public.payment_records enable row level security;
alter table public.crm_sync_jobs enable row level security;

create policy "members can read their organizations"
  on public.organizations for select
  using (id in (select public.current_org_ids()) or public.current_user_is_admin());

create policy "users can read own profile"
  on public.profiles for select
  using (id = auth.uid() or public.current_user_is_admin());

create policy "members can read org membership"
  on public.organization_memberships for select
  using (organization_id in (select public.current_org_ids()) or public.current_user_is_admin());

create policy "members can read vehicles"
  on public.vehicle_profiles for select
  using (organization_id in (select public.current_org_ids()) or public.current_user_is_admin());

create policy "members can write own vehicles"
  on public.vehicle_profiles for all
  using (organization_id in (select public.current_org_ids()) or public.current_user_is_admin())
  with check (organization_id in (select public.current_org_ids()) or public.current_user_is_admin());

create policy "members can read quotes"
  on public.quote_requests for select
  using (organization_id in (select public.current_org_ids()) or public.current_user_is_admin());

create policy "members can create quotes"
  on public.quote_requests for insert
  with check (organization_id in (select public.current_org_ids()) or public.current_user_is_admin());

create policy "admins can update quotes"
  on public.quote_requests for update
  using (public.current_user_is_admin())
  with check (public.current_user_is_admin());

create policy "members can read shipments"
  on public.shipments for select
  using (organization_id in (select public.current_org_ids()) or public.current_user_is_admin());

create policy "admins can manage shipments"
  on public.shipments for all
  using (public.current_user_is_admin())
  with check (public.current_user_is_admin());

create policy "members can read shipment events"
  on public.shipment_events for select
  using (
    exists (
      select 1
      from public.shipments
      where shipments.id = shipment_events.shipment_id
        and (
          shipments.organization_id in (select public.current_org_ids())
          or public.current_user_is_admin()
        )
    )
  );

create policy "users can read own notifications"
  on public.notifications for select
  using (user_id = auth.uid() or public.current_user_is_admin());

create policy "users can update own notifications"
  on public.notifications for update
  using (user_id = auth.uid() or public.current_user_is_admin())
  with check (user_id = auth.uid() or public.current_user_is_admin());

create policy "admins can read payments"
  on public.payment_records for select
  using (public.current_user_is_admin());

create policy "admins can manage crm jobs"
  on public.crm_sync_jobs for all
  using (public.current_user_is_admin())
  with check (public.current_user_is_admin());
