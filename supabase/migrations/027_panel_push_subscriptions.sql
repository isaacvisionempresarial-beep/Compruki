-- COMPRUKI · suscripciones Web Push del panel (equipo)
-- Ejecutar en Supabase → SQL Editor → New query → Run
-- Requiere 001_tenants.sql.

create table if not exists public.panel_push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  endpoint text not null,
  p256dh text not null,
  auth text not null,
  user_agent text not null default '',
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  unique (endpoint)
);

create index if not exists panel_push_subscriptions_tenant_user_idx
  on public.panel_push_subscriptions (tenant_id, user_id);

create index if not exists panel_push_subscriptions_tenant_idx
  on public.panel_push_subscriptions (tenant_id);

alter table public.panel_push_subscriptions enable row level security;

-- El panel escribe/lee vía service role en server actions/API.
-- Miembros solo ven sus propias filas (diagnóstico).
drop policy if exists panel_push_subscriptions_select_own on public.panel_push_subscriptions;
create policy panel_push_subscriptions_select_own on public.panel_push_subscriptions
  for select
  using (user_id = auth.uid());
