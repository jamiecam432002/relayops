
-- A referenced column combination must be unique
-- for a composite foreign key.

alter table public.service_locations
add constraint service_locations_org_customer_id_unique
unique (organization_id, customer_id, id);


create table public.work_orders (
  id uuid primary key default gen_random_uuid(),

  organization_id uuid not null
    references public.organizations(id)
    on delete restrict,

  customer_id uuid not null,
  location_id uuid not null,

  title text not null
    check (char_length(btrim(title)) between 3 and 160),

  description text,

  status text not null default 'new'
    check (status in (
      'new',
      'scheduled',
      'in_progress',
      'on_hold',
      'completed',
      'cancelled'
    )),

  priority text not null default 'normal'
    check (priority in (
      'low',
      'normal',
      'high',
      'urgent'
    )),

  scheduled_start timestamptz,
  scheduled_end timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint work_orders_customer_fk
    foreign key (organization_id, customer_id)
    references public.customers (organization_id, id)
    on delete restrict,

  constraint work_orders_location_fk
    foreign key (
      organization_id,
      customer_id,
      location_id
    )
    references public.service_locations (
      organization_id,
      customer_id,
      id
    )
    on delete restrict,

  constraint work_orders_schedule_check
    check (
      scheduled_start is null
      or scheduled_end is null
      or scheduled_end >= scheduled_start
    )
);

create index work_orders_org_customer_idx
  on public.work_orders (organization_id, customer_id);

create index work_orders_org_status_idx
  on public.work_orders (organization_id, status);

alter table public.work_orders
  enable row level security;
