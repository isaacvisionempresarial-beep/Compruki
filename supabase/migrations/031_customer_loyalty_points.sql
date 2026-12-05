-- COMPRUKI · Puntos de cliente por compras verificadas (entregado + cobrado)
-- Canje en futuras compras. Reversión en devolución / quitar cobro.

create table if not exists public.loyalty_settings (
  tenant_id uuid primary key references public.tenants (id) on delete cascade,
  enabled boolean not null default true,
  -- Puntos ganados por cada 1000 COP del valor de producto (sin flete interno del precio).
  points_per_1000_cop integer not null default 10
    check (points_per_1000_cop >= 0 and points_per_1000_cop <= 100000),
  -- Valor de canje: cada punto descuenta N COP del total al recibir.
  cop_per_point integer not null default 10
    check (cop_per_point >= 1 and cop_per_point <= 100000),
  min_redeem_points integer not null default 50
    check (min_redeem_points >= 0 and min_redeem_points <= 1000000),
  -- Tope de canje como % del total de productos del pedido.
  max_redeem_percent integer not null default 30
    check (max_redeem_percent >= 0 and max_redeem_percent <= 100),
  exclude_shipping boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.loyalty_ledger (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  order_id text,
  order_number text not null default '',
  delta integer not null,
  reason text not null
    check (reason in ('earn', 'reverse_earn', 'redeem', 'restore_redeem', 'adjust')),
  note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists loyalty_ledger_user_idx
  on public.loyalty_ledger (tenant_id, user_id, created_at desc);

create index if not exists loyalty_ledger_order_idx
  on public.loyalty_ledger (tenant_id, order_id);

-- Una sola acumulación / reversión / canje por pedido y motivo.
create unique index if not exists loyalty_ledger_order_reason_uidx
  on public.loyalty_ledger (tenant_id, order_id, reason)
  where order_id is not null and reason in ('earn', 'reverse_earn', 'redeem', 'restore_redeem');

alter table public.loyalty_settings enable row level security;
alter table public.loyalty_ledger enable row level security;

drop policy if exists loyalty_settings_member on public.loyalty_settings;
create policy loyalty_settings_member on public.loyalty_settings
  for all
  using (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = loyalty_settings.tenant_id and m.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = loyalty_settings.tenant_id and m.user_id = auth.uid()
    )
  );

drop policy if exists loyalty_ledger_member on public.loyalty_ledger;
create policy loyalty_ledger_member on public.loyalty_ledger
  for all
  using (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = loyalty_ledger.tenant_id and m.user_id = auth.uid()
    )
    or user_id = auth.uid()
  )
  with check (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = loyalty_ledger.tenant_id and m.user_id = auth.uid()
    )
    or user_id = auth.uid()
  );

insert into public.loyalty_settings (tenant_id)
select t.id from public.tenants t
on conflict (tenant_id) do nothing;
