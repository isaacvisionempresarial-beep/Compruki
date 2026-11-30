import { getPilotTenantId } from "@/server/tenant";
import { listTenantFaq, upsertTenantFaqEntry } from "@/server/tenant-faq-crud";
import { type FaqCategory } from "@/server/tenant-faq-types";

/** FAQ sugeridas para tienda dropshipping / Dropi (el operador puede editarlas). */
export const DROPI_FAQ_SEEDS: Array<{
  category: FaqCategory;
  question: string;
  answer: string;
  keywords: string;
  sortOrder: number;
}> = [
  {
    category: "envios",
    question: "¿Cuánto tarda un envío típico?",
    answer:
      "En Colombia los envíos con transportadoras aliadas suelen tomar entre 24 y 72 horas hábiles según ciudad y cobertura. Te confirmamos tiempos al validar tu pedido; no prometemos una fecha fija por chat.",
    keywords: "tarda,demora,24,72,horas,tiempo envio,cuanto demora",
    sortOrder: 21,
  },
  {
    category: "envios",
    question: "¿Cómo hago seguimiento de mi guía?",
    answer:
      "Cuando el pedido sale, te compartimos el número de guía y la transportadora. Con esos datos puedes rastrearlo; si no te llega el número, escríbenos tu pedido y lo revisamos.",
    keywords: "guia,rastreo,tracking,transportadora,seguimiento guia,numero de guia",
    sortOrder: 22,
  },
  {
    category: "envios",
    question: "¿Qué pasa si no estoy en casa para recibir?",
    answer:
      "La transportadora suele reintentar o dejar novedad. Avísanos tu disponibilidad o una dirección/persona alternativa con el número de pedido para coordinar el reintento.",
    keywords: "no estoy,ausente,reintento,novedad,no recibí,no estaba",
    sortOrder: 23,
  },
  {
    category: "envios",
    question: "¿Hacen envíos a mi ciudad o municipio?",
    answer:
      "La cobertura depende de la transportadora del destino. Indícanos ciudad y barrio/municipio con el pedido y te confirmamos si hay cobertura contra entrega o alternativas.",
    keywords: "cobertura,ciudad,municipio,zona,llega a,donde envian",
    sortOrder: 24,
  },
  {
    category: "pagos",
    question: "¿El flete está incluido en el precio?",
    answer:
      "El flete se confirma al armar el pedido. En la ficha el precio publicado es del producto; el envío se acuerda antes de despachar. Nadie cobra por este chat.",
    keywords: "flete,incluido,envio gratis,costo envio,cuanto sale el envio",
    sortOrder: 31,
  },
  {
    category: "pagos",
    question: "¿Puedo pagar anticipado en vez de contra entrega?",
    answer:
      "El canal principal es contra entrega (pagas al recibir). Si necesitas otra forma de pago, un asesor te indica las opciones disponibles para tu pedido.",
    keywords: "anticipado,transferencia,nequi,daviplata,pse,prepago",
    sortOrder: 32,
  },
  {
    category: "pedidos",
    question: "¿Puedo cambiar la dirección después de pedir?",
    answer:
      "Sí, si el pedido aún no fue despachado. Envíanos el número de pedido y la dirección nueva completa (ciudad, barrio, referencia y celular).",
    keywords: "cambiar direccion,otra direccion,actualizar direccion,mudanza",
    sortOrder: 11,
  },
  {
    category: "pedidos",
    question: "¿Puedo cancelar mi pedido?",
    answer:
      "Se puede cancelar si todavía no ha salido a ruta. Pasa el número de pedido y el motivo; un asesor confirma si aún es posible.",
    keywords: "cancelar,anular,ya no quiero,cancelacion",
    sortOrder: 12,
  },
  {
    category: "pedidos",
    question: "¿Confirman el pedido antes de despachar?",
    answer:
      "Sí. Validamos datos y disponibilidad antes de despachar. Mantén tu celular disponible por si necesitamos confirmar dirección o valor a pagar.",
    keywords: "confirmar,confirmacion,validar,antes de enviar,llaman",
    sortOrder: 13,
  },
  {
    category: "postventa",
    question: "¿Qué pasa si el pedido es devuelto?",
    answer:
      "Si no se entrega, el paquete puede volver a bodega. Escríbenos el número de pedido y te orientamos sobre reenvío o cierre del caso. No resolvemos cobros por este chat.",
    keywords: "devuelto,devolucion,retorno,no entregado,vuelve",
    sortOrder: 51,
  },
  {
    category: "postventa",
    question: "¿El producto viene sellado / es original?",
    answer:
      "Despachamos productos según la ficha publicada. Si algo llega incompleto o dañado, envíanos foto, número de pedido y descripción para revisión de posventa.",
    keywords: "original,sellado,falso,calidad,nuevo,garantia producto",
    sortOrder: 52,
  },
  {
    category: "general",
    question: "¿Son una tienda dropshipping?",
    answer:
      "Somos una tienda online: alistamos y despachamos con aliados logísticos. El pedido lo gestionas con nosotros por este chat y el panel; no cobramos aquí.",
    keywords: "dropi,dropshipping,proveedor,bodega,quien envia",
    sortOrder: 5,
  },
  {
    category: "general",
    question: "¿Puedo pedir varios productos en un solo envío?",
    answer:
      "Sí, según stock y destino. Indica los productos o el número de pedido y confirmamos si van juntos o en despachos separados.",
    keywords: "varios,juntos,mismo envio,combo,mas de uno",
    sortOrder: 6,
  },
];

/** Inserta FAQ Dropi que aún no existan (por pregunta exacta). */
export async function ensureDropiFaqSeeds(
  tenantId?: string,
): Promise<{ added: number; total: number; error: string | null }> {
  const id = tenantId ?? (await getPilotTenantId());
  const existing = await listTenantFaq(id);
  const known = new Set(existing.map((row) => row.question.trim().toLowerCase()));
  let added = 0;
  let lastError: string | null = null;
  for (const seed of DROPI_FAQ_SEEDS) {
    if (known.has(seed.question.trim().toLowerCase())) continue;
    const result = await upsertTenantFaqEntry({
      tenantId: id,
      category: seed.category,
      question: seed.question,
      answer: seed.answer,
      keywords: seed.keywords,
      enabled: true,
      sortOrder: seed.sortOrder,
    });
    if (result.error) {
      lastError = result.error;
      continue;
    }
    added += 1;
    known.add(seed.question.trim().toLowerCase());
  }
  return { added, total: known.size, error: lastError };
}


