-- RelayOps — Stage 4A
-- Tenant-scoped customers and service locations
-- Assumes Stage 1–3 migrations, including private.set_updated_at(), are applied.

begin;

-- 1. Customer directory: each organization owns its own customer records.
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null
    references public.organizations(id) on delete restrict,
  name text not null
    check (char_length(btrim(name)) between 2 and 160),
  contact_name text,
  contact_email text,
  contact_phone text,
  status text not null default 'active'
    check (status in ('active', 'inactive')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint customers_org_id_id_unique
    unique (organization_id, id)
);

-- 2. Physical service sites belong to a customer *within the same tenant*.
create table public.service_locations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null
    references public.organizations(id) on delete restrict,
  customer_id uuid not null,
  name text not null
    check (char_length(btrim(name)) between 2 and 160),
  address_line1 text not null
    check (char_length(btrim(address_line1)) > 0),
  address_line2 text,
  city text not null
    check (char_length(btrim(city)) > 0),
  region text not null
    check (char_length(btrim(region)) > 0),
  postal_code text,
  country text not null default 'CA',
  contact_name text,
  contact_email text,
  contact_phone text,
  status text not null default 'active'
    check (status in ('active', 'inactive')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint locations_customer_same_org_fk
    foreign key (organization_id, customer_id)
    references public.customers (organization_id, id)
    on update restrict on delete restrict
);

-- 3. Indexes to support tenant directory and locations-by-customer queries.
create index customers_org_status_name_idx
  on public.customers (organization_id, status, name);
create index locations_org_customer_idx
  on public.service_locations (organization_id, customer_id, name);

-- 4. Reuse the Stage 1 updated_at trigger function.
create trigger customers_updated_at
  before update on public.customers
  for each row execute function private.set_updated_at();

create trigger service_locations_updated_at
  before update on public.service_locations
  for each row execute function private.set_updated_at();

-- 5. Only active admins and dispatchers may manage customer-directory data.
-- This helper reads membership rows as its owner, avoiding recursive RLS.
create function private.can_manage_customer_data(p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organization_memberships m
    where m.organization_id = p_org_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
      and m.role in ('admin', 'dispatcher')
  );
$$;

grant usage on schema private to authenticated;

revoke all on function private.can_manage_customer_data(uuid)
  from public, anon, authenticated;
grant execute on function private.can_manage_customer_data(uuid)
  to authenticated;

-- 6. RLS: row access is scoped by organization AND membership role.
alter table public.customers enable row level security;
alter table public.service_locations enable row level security;

create policy "Customer directory: read"
  on public.customers for select to authenticated
  using (private.can_manage_customer_data(organization_id));

create policy "Customer directory: create"
  on public.customers for insert to authenticated
  with check (private.can_manage_customer_data(organization_id));

create policy "Customer directory: update"
  on public.customers for update to authenticated
  using (private.can_manage_customer_data(organization_id))
  with check (private.can_manage_customer_data(organization_id));

create policy "Service locations: read"
  on public.service_locations for select to authenticated
  using (private.can_manage_customer_data(organization_id));

create policy "Service locations: create"
  on public.service_locations for insert to authenticated
  with check (private.can_manage_customer_data(organization_id));

create policy "Service locations: update"
  on public.service_locations for update to authenticated
  using (private.can_manage_customer_data(organization_id))
  with check (private.can_manage_customer_data(organization_id));

-- No DELETE policies: retain historical customer/location records.
-- No technician policies yet: technician visibility will be narrowly scoped
-- to assigned work orders in a later migration.

-- 7. Explicit Data API grants, restricted to intended columns.
-- Tenant IDs, primary keys, customer ownership, and timestamps cannot be
-- changed by a browser user with these grants.
revoke all on table public.customers from public, anon, authenticated;
revoke all on table public.service_locations from public, anon, authenticated;

grant select on table public.customers to authenticated;
grant insert (
  organization_id, name, contact_name, contact_email,
  contact_phone, status, notes
) on table public.customers to authenticated;
grant update (
  name, contact_name, contact_email, contact_phone, status, notes
) on table public.customers to authenticated;

grant select on table public.service_locations to authenticated;
grant insert (
  organization_id, customer_id, name, address_line1, address_line2,
  city, region, postal_code, country,
  contact_name, contact_email, contact_phone, status, notes
) on table public.service_locations to authenticated;
grant update (
  name, address_line1, address_line2, city, region, postal_code, country,
  contact_name, contact_email, contact_phone, status, notes
) on table public.service_locations to authenticated;

commit;
