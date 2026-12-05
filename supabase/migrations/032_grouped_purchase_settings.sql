-- COMPRUKI · Parámetros de compras agrupadas (mismo envío)
-- Descuento al agregar otro producto que sale en el mismo envío.

create table if not exists public.grouped_purchase_settings (
  tenant_id uuid primary key references public.tenants (id) on delete cascade,
  enabled boolean not null default true,
  -- COP de descuento por cada unidad adicional del mismo grupo de envío.
  same_ship_discount_cop integer not null default 5000
    check (same_ship_discount_cop >= 0 and same_ship_discount_cop <= 1000000),
  updated_at timestamptz not null default now()
);

alter table public.grouped_purchase_settings enable row level security;

drop policy if exists grouped_purchase_settings_member on public.grouped_purchase_settings;
create policy grouped_purchase_settings_member on public.grouped_purchase_settings
  for all
  using (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = grouped_purchase_settings.tenant_id and m.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = grouped_purchase_settings.tenant_id and m.user_id = auth.uid()
    )
  );

insert into public.grouped_purchase_settings (tenant_id)
select t.id from public.tenants t
on conflict (tenant_id) do nothing;
