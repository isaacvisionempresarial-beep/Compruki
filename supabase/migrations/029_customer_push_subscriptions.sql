-- COMPRUKI · suscripciones Web Push de clientes de la tienda (avisos del estado de sus pedidos)
-- Ejecutar en Supabase → SQL Editor → New query → Run
-- Separada de panel_push_subscriptions para que un cliente nunca reciba avisos del equipo.

create table if not exists public.customer_push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  endpoint text not null,
  p256dh text not null,
  auth text not null,
  user_agent text not null default '',
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  unique (endpoint)
);

create index if not exists customer_push_subscriptions_user_idx
  on public.customer_push_subscriptions (user_id);

alter table public.customer_push_subscriptions enable row level security;

-- La tienda escribe/lee vía service role en la API; el cliente solo ve sus filas.
drop policy if exists customer_push_subscriptions_select_own on public.customer_push_subscriptions;
create policy customer_push_subscriptions_select_own on public.customer_push_subscriptions
  for select
  using (user_id = auth.uid());
