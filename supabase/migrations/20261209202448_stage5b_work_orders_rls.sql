
-- Stage 5B: Work Order authorization

-- 1. Permission helper
create or replace function private.can_manage_work_orders(
  p_org_id uuid
)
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

revoke all on function
  private.can_manage_work_orders(uuid)
from public;

grant usage on schema private to authenticated;

grant execute on function
  private.can_manage_work_orders(uuid)
to authenticated;


-- 2. SELECT: Admins and dispatchers can read
-- work orders belonging to their organization.
create policy "work_orders_select"
on public.work_orders
for select
to authenticated
using (
  private.can_manage_work_orders(organization_id)
);


-- 3. INSERT: Admins and dispatchers can create
-- work orders in their organization.
create policy "work_orders_insert"
on public.work_orders
for insert
to authenticated
with check (
  private.can_manage_work_orders(organization_id)
);


-- 4. UPDATE: Admins and dispatchers can update
-- work orders belonging to their organization.
create policy "work_orders_update"
on public.work_orders
for update
to authenticated
using (
  private.can_manage_work_orders(organization_id)
)
with check (
  private.can_manage_work_orders(organization_id)
);


-- 5. Table privileges
-- Start from explicit authenticated permissions.
revoke all on public.work_orders
from public, anon, authenticated;

grant select, insert on public.work_orders
to authenticated;

-- Allow edits to operational fields, but not
-- organization_id, id or audit timestamps.
grant update (
  customer_id,
  location_id,
  title,
  description,
  status,
  priority,
  scheduled_start,
  scheduled_end
)
on public.work_orders
to authenticated;
