-- COMPRUKI · Bot WhatsApp + FAQ de operación
-- Ejecutar en Supabase → SQL Editor → New query → Run
-- Requiere 001_tenants, 004_agents, 021_whatsapp_inbox_crm.

create table if not exists public.whatsapp_bot_settings (
  tenant_id uuid primary key references public.tenants (id) on delete cascade,
  enabled boolean not null default true,
  handoff_retry_minutes integer not null default 15
    check (handoff_retry_minutes >= 1 and handoff_retry_minutes <= 24 * 60),
  handoff_escalate_minutes integer not null default 45
    check (handoff_escalate_minutes >= 1 and handoff_escalate_minutes <= 24 * 60),
  daily_send_cap integer not null default 200
    check (daily_send_cap >= 0 and daily_send_cap <= 5000),
  reengage_enabled boolean not null default true,
  reengage_hours_before_close numeric(4, 1) not null default 2.0
    check (reengage_hours_before_close >= 0.5 and reengage_hours_before_close <= 12),
  updated_at timestamptz not null default now()
);

create table if not exists public.tenant_faq_entries (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  category text not null default 'general'
    check (category in ('pedidos', 'envios', 'pagos', 'horarios', 'postventa', 'general')),
  question text not null default '',
  answer text not null default '',
  keywords text not null default '',
  enabled boolean not null default true,
  sort_order integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tenant_faq_entries_tenant_idx
  on public.tenant_faq_entries (tenant_id, enabled, sort_order, category);

alter table public.whatsapp_conversations
  add column if not exists bot_mode text not null default 'auto'
    check (bot_mode in ('auto', 'paused', 'human'));

alter table public.whatsapp_conversations
  add column if not exists bot_handoff_started_at timestamptz;

alter table public.whatsapp_conversations
  add column if not exists bot_escalated_at timestamptz;

alter table public.whatsapp_conversations
  add column if not exists human_took_over_at timestamptz;

alter table public.whatsapp_conversations
  add column if not exists bot_last_intent text not null default '';

alter table public.whatsapp_bot_settings enable row level security;
alter table public.tenant_faq_entries enable row level security;

drop policy if exists whatsapp_bot_settings_member on public.whatsapp_bot_settings;
create policy whatsapp_bot_settings_member on public.whatsapp_bot_settings
  for all
  using (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = whatsapp_bot_settings.tenant_id and m.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = whatsapp_bot_settings.tenant_id and m.user_id = auth.uid()
    )
  );

drop policy if exists tenant_faq_entries_member on public.tenant_faq_entries;
create policy tenant_faq_entries_member on public.tenant_faq_entries
  for all
  using (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = tenant_faq_entries.tenant_id and m.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = tenant_faq_entries.tenant_id and m.user_id = auth.uid()
    )
  );

-- Semilla bot + FAQ piloto
insert into public.whatsapp_bot_settings (tenant_id, enabled)
select t.id, true
from public.tenants t
where t.slug = 'tienda-piloto'
on conflict (tenant_id) do nothing;

insert into public.agent_configs (tenant_id, agent_id, enabled, monthly_budget_cop, notes)
select t.id, 'AG-11', true, 0, 'Bot WhatsApp: auto-respuesta + FAQ + retoma 24 h.'
from public.tenants t
where t.slug = 'tienda-piloto'
on conflict (tenant_id, agent_id) do nothing;

insert into public.tenant_faq_entries (tenant_id, category, question, answer, keywords, sort_order)
select t.id, v.category, v.question, v.answer, v.keywords, v.sort_order
from public.tenants t
cross join (
  values
    (
      'pedidos',
      '¿Cómo consulto el estado de mi pedido?',
      'Indícanos el número de pedido o el celular con el que compraste. Un asesor confirma el estado en el panel. No cobramos por WhatsApp.',
      'pedido,estado,seguimiento,donde esta',
      10
    ),
    (
      'envios',
      '¿Cuánto tarda el envío?',
      'El envío se acuerda antes de despachar. No hay una fecha fija prometida en el chat. Si ya tienes guía, te ayudamos a ubicarlo con el número de pedido.',
      'envio,demora,llega,tiempo,domicilio,flete',
      20
    ),
    (
      'pagos',
      '¿Cómo pago?',
      'Pagas al recibir (contra entrega) el precio publicado. Nadie cobra por este chat.',
      'pago,pagar,contraentrega,contra entrega',
      30
    ),
    (
      'horarios',
      '¿En qué horario atienden?',
      'Respondemos por WhatsApp en horario de operación de la tienda. Si escribiste fuera de horario, te respondemos en la siguiente franja hábil.',
      'horario,hora,atienden,abierto',
      40
    ),
    (
      'postventa',
      '¿Qué hago si hay un problema con el pedido?',
      'Cuéntanos el número de pedido y qué pasó (daño, falta, demora). Un asesor de posventa te orienta. No resolvemos cobros por este chat.',
      'problema,daño,faltante,devolucion,garantia',
      50
    )
) as v(category, question, answer, keywords, sort_order)
where t.slug = 'tienda-piloto'
  and not exists (
    select 1 from public.tenant_faq_entries f where f.tenant_id = t.id
  );
