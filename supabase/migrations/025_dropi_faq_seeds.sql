-- COMPRUKI · FAQ adicionales Dropi / dropshipping (idempotente por pregunta)
-- Ejecutar en Supabase → SQL Editor si el panel no las muestra tras desplegar.

insert into public.tenant_faq_entries (tenant_id, category, question, answer, keywords, sort_order)
select t.id, v.category, v.question, v.answer, v.keywords, v.sort_order
from public.tenants t
cross join (
  values
    (
      'general',
      '¿Son una tienda dropshipping?',
      'Somos una tienda online: alistamos y despachamos con aliados logísticos. El pedido lo gestionas con nosotros por este chat y el panel; no cobramos aquí.',
      'dropi,dropshipping,proveedor,bodega,quien envia',
      5
    ),
    (
      'general',
      '¿Puedo pedir varios productos en un solo envío?',
      'Sí, según stock y destino. Indica los productos o el número de pedido y confirmamos si van juntos o en despachos separados.',
      'varios,juntos,mismo envio,combo,mas de uno',
      6
    ),
    (
      'pedidos',
      '¿Puedo cambiar la dirección después de pedir?',
      'Sí, si el pedido aún no fue despachado. Envíanos el número de pedido y la dirección nueva completa (ciudad, barrio, referencia y celular).',
      'cambiar direccion,otra direccion,actualizar direccion,mudanza',
      11
    ),
    (
      'pedidos',
      '¿Puedo cancelar mi pedido?',
      'Se puede cancelar si todavía no ha salido a ruta. Pasa el número de pedido y el motivo; un asesor confirma si aún es posible.',
      'cancelar,anular,ya no quiero,cancelacion',
      12
    ),
    (
      'pedidos',
      '¿Confirman el pedido antes de despachar?',
      'Sí. Validamos datos y disponibilidad antes de despachar. Mantén tu celular disponible por si necesitamos confirmar dirección o valor a pagar.',
      'confirmar,confirmacion,validar,antes de enviar,llaman',
      13
    ),
    (
      'envios',
      '¿Cuánto tarda un envío típico?',
      'En Colombia los envíos con transportadoras aliadas suelen tomar entre 24 y 72 horas hábiles según ciudad y cobertura. Te confirmamos tiempos al validar tu pedido; no prometemos una fecha fija por chat.',
      'tarda,demora,24,72,horas,tiempo envio,cuanto demora',
      21
    ),
    (
      'envios',
      '¿Cómo hago seguimiento de mi guía?',
      'Cuando el pedido sale, te compartimos el número de guía y la transportadora. Con esos datos puedes rastrearlo; si no te llega el número, escríbenos tu pedido y lo revisamos.',
      'guia,rastreo,tracking,transportadora,seguimiento guia,numero de guia',
      22
    ),
    (
      'envios',
      '¿Qué pasa si no estoy en casa para recibir?',
      'La transportadora suele reintentar o dejar novedad. Avísanos tu disponibilidad o una dirección/persona alternativa con el número de pedido para coordinar el reintento.',
      'no estoy,ausente,reintento,novedad,no recibí,no estaba',
      23
    ),
    (
      'envios',
      '¿Hacen envíos a mi ciudad o municipio?',
      'La cobertura depende de la transportadora del destino. Indícanos ciudad y barrio/municipio con el pedido y te confirmamos si hay cobertura contra entrega o alternativas.',
      'cobertura,ciudad,municipio,zona,llega a,donde envian',
      24
    ),
    (
      'pagos',
      '¿El flete está incluido en el precio?',
      'El flete se confirma al armar el pedido. En la ficha el precio publicado es del producto; el envío se acuerda antes de despachar. Nadie cobra por este chat.',
      'flete,incluido,envio gratis,costo envio,cuanto sale el envio',
      31
    ),
    (
      'pagos',
      '¿Puedo pagar anticipado en vez de contra entrega?',
      'El canal principal es contra entrega (pagas al recibir). Si necesitas otra forma de pago, un asesor te indica las opciones disponibles para tu pedido.',
      'anticipado,transferencia,nequi,daviplata,pse,prepago',
      32
    ),
    (
      'postventa',
      '¿Qué pasa si el pedido es devuelto?',
      'Si no se entrega, el paquete puede volver a bodega. Escríbenos el número de pedido y te orientamos sobre reenvío o cierre del caso. No resolvemos cobros por este chat.',
      'devuelto,devolucion,retorno,no entregado,vuelve',
      51
    ),
    (
      'postventa',
      '¿El producto viene sellado / es original?',
      'Despachamos productos según la ficha publicada. Si algo llega incompleto o dañado, envíanos foto, número de pedido y descripción para revisión de posventa.',
      'original,sellado,falso,calidad,nuevo,garantia producto',
      52
    )
) as v(category, question, answer, keywords, sort_order)
where t.slug = 'tienda-piloto'
  and not exists (
    select 1
    from public.tenant_faq_entries f
    where f.tenant_id = t.id
      and lower(trim(f.question)) = lower(trim(v.question))
  );
