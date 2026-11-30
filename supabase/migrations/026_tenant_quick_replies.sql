-- COMPRUKI · Respuestas rápidas Inbox (por categoría)
-- Ejecutar en Supabase → SQL Editor si el panel pide la migración.

create table if not exists public.tenant_quick_replies (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  category text not null default 'general'
    check (category in ('saludo', 'catalogo', 'pedido', 'espera', 'cierre', 'general')),
  label text not null default '',
  body text not null default '',
  enabled boolean not null default true,
  sort_order integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tenant_quick_replies_tenant_idx
  on public.tenant_quick_replies (tenant_id, enabled, category, sort_order);

alter table public.tenant_quick_replies enable row level security;

drop policy if exists tenant_quick_replies_member on public.tenant_quick_replies;
create policy tenant_quick_replies_member on public.tenant_quick_replies
  for all
  using (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = tenant_quick_replies.tenant_id and m.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = tenant_quick_replies.tenant_id and m.user_id = auth.uid()
    )
  );

insert into public.tenant_quick_replies (tenant_id, category, label, body, sort_order)
select t.id, v.category, v.label, v.body, v.sort_order
from public.tenants t
cross join (
  values
    (
      'saludo',
      'Saludo',
      'Hola{nombre}, gracias por escribirnos a Compruki. ¿En qué te ayudamos?',
      10
    ),
    (
      'catalogo',
      'Disponible',
      'Sí, lo tenemos disponible. ¿Para qué ciudad lo necesitas?',
      20
    ),
    (
      'catalogo',
      'Precio',
      'Te confirmo precio y envío con gusto. ¿Me dices el producto y tu ciudad?',
      21
    ),
    (
      'pedido',
      'Armar pedido',
      'Perfecto. Para armar el pedido necesito nombre completo, ciudad, dirección y celular de contacto.',
      30
    ),
    (
      'espera',
      'Un momento',
      'Dame un momento, lo reviso y te confirmo por aquí.',
      40
    ),
    (
      'cierre',
      'Cierre',
      'Quedamos atentos. Cualquier duda nos escribes por este mismo chat.',
      50
    )
) as v(category, label, body, sort_order)
where t.slug = 'tienda-piloto'
  and not exists (
    select 1 from public.tenant_quick_replies q where q.tenant_id = t.id
  );
