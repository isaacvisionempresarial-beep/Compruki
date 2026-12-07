-- COMPRUKI · Pago anticipado (Wompi / Mercado Pago)
-- Descuento % (5–10) sobre precio publicado menos flete interno.

create table if not exists public.prepaid_payment_settings (
  tenant_id uuid primary key references public.tenants (id) on delete cascade,
  enabled boolean not null default false,
  discount_percent integer not null default 5
    check (discount_percent >= 5 and discount_percent <= 10),
  updated_at timestamptz not null default now()
);

alter table public.prepaid_payment_settings enable row level security;

drop policy if exists prepaid_payment_settings_member on public.prepaid_payment_settings;
create policy prepaid_payment_settings_member on public.prepaid_payment_settings
  for all
  using (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = prepaid_payment_settings.tenant_id and m.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.memberships m
      where m.tenant_id = prepaid_payment_settings.tenant_id and m.user_id = auth.uid()
    )
  );

insert into public.prepaid_payment_settings (tenant_id)
select t.id from public.tenants t
on conflict (tenant_id) do nothing;
