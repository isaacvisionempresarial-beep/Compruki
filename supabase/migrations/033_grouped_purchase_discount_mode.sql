-- COMPRUKI · Descuento compras agrupadas: fijo COP o % (5–10) sobre valor sin flete/costo proveedor

alter table public.grouped_purchase_settings
  add column if not exists discount_mode text not null default 'fixed'
    check (discount_mode in ('fixed', 'percent'));

alter table public.grouped_purchase_settings
  add column if not exists same_ship_discount_percent integer not null default 5
    check (same_ship_discount_percent >= 5 and same_ship_discount_percent <= 10);

-- FAQ compras agrupadas (idempotente por pregunta)
insert into public.tenant_faq_entries (tenant_id, category, question, answer, keywords, sort_order)
select
  t.id,
  'pagos',
  '¿Hay descuento si pido varios productos juntos?',
  'Sí. Si agregas otro producto que sale en el mismo envío, aplica un descuento por cada unidad adicional (compra agrupada). El valor lo define la tienda: puede ser un monto fijo o un porcentaje entre 5% y 10% sobre el valor del producto. En el carrito y al pagar ves el descuento exacto. Nadie cobra por este chat.',
  'descuento,juntos juntos,mismo envio,compra agrupada,agrupar,varios productos,combo envio',
  34
from public.tenants t
where not exists (
  select 1
  from public.tenant_faq_entries f
  where f.tenant_id = t.id
    and lower(trim(f.question)) = lower(trim('¿Hay descuento si pido varios productos juntos?'))
);
