-- COMPRUKI · envío incluido en el precio (copy FAQ + tagline)
-- Actualiza respuestas ya sembradas; no cambia precios ni totales.

update public.tenant_faq_entries
set
  answer = 'Sí. El envío está incluido en el precio publicado. Pagas ese total al recibir; no se suma flete aparte. Nadie cobra por este chat.',
  updated_at = now()
where question = '¿El flete está incluido en el precio?';

update public.tenant_faq_entries
set
  answer = 'El envío está incluido en el precio. Te confirmamos tiempos al validar tu pedido; no hay una fecha fija prometida en el chat. Si ya tienes guía, te ayudamos a ubicarlo con el número de pedido.',
  updated_at = now()
where question in ('¿Cuánto tarda el envío?', '¿Cuánto tarda un envío típico?')
   or (
    answer ilike '%El envío se acuerda antes de despachar%'
    and question ilike '%tarda%envío%'
  );

update public.tenants
set public_tagline = replace(
  public_tagline,
  'El envío se acuerda aparte',
  'El envío está incluido en el precio'
)
where public_tagline ilike '%El envío se acuerda aparte%';

update public.tenant_quick_replies
set
  body = 'Te confirmo el precio (envío incluido) con gusto. ¿Me dices el producto y tu ciudad?',
  updated_at = now()
where label = 'Precio'
  and body ilike '%precio y envío%';
