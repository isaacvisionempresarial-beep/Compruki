-- COMPRUKI · columnas indexables de pedidos (status, nombre, total, cobro)
-- Ejecutar en Supabase → SQL Editor → New query → Run
-- Requiere 002_catalog_orders.sql (+ 017 customer_user_id si aplica).
-- Dropi sigue en pausa: esto no conecta proveedor.

alter table public.orders
  add column if not exists status text,
  add column if not exists customer_name text not null default '',
  add column if not exists total numeric not null default 0,
  add column if not exists collected boolean not null default false,
  add column if not exists updated_at timestamptz not null default now();

-- Backfill desde el documento JSONB (piloto).
update public.orders
set
  status = coalesce(nullif(trim(document ->> 'status'), ''), status, 'pendiente_confirmacion'),
  customer_name = coalesce(nullif(trim(document ->> 'customerName'), ''), customer_name, ''),
  total = coalesce((document ->> 'total')::numeric, total, 0),
  collected = coalesce((document ->> 'collected')::boolean, collected, false),
  updated_at = coalesce(
    nullif(document ->> 'updatedAt', '')::timestamptz,
    nullif(document ->> 'createdAt', '')::timestamptz,
    updated_at,
    created_at,
    now()
  )
where document is not null;

-- Si quedó null (filas raras), fuerza un valor usable.
update public.orders
set status = 'pendiente_confirmacion'
where status is null or trim(status) = '';

create index if not exists orders_tenant_status_idx
  on public.orders (tenant_id, status);

create index if not exists orders_tenant_updated_idx
  on public.orders (tenant_id, updated_at desc);

create index if not exists orders_tenant_collected_idx
  on public.orders (tenant_id, collected)
  where collected = true;
