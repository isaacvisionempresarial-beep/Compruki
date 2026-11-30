import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";

export type FaqCategory =
  | "pedidos"
  | "envios"
  | "pagos"
  | "horarios"
  | "postventa"
  | "general";

export type TenantFaqEntry = {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  keywords: string;
  enabled: boolean;
  sortOrder: number;
  updatedAt: string;
};

const CATEGORIES = new Set<FaqCategory>([
  "pedidos",
  "envios",
  "pagos",
  "horarios",
  "postventa",
  "general",
]);

function mapRow(row: Record<string, unknown>): TenantFaqEntry {
  const categoryRaw = String(row.category ?? "general");
  const category = CATEGORIES.has(categoryRaw as FaqCategory)
    ? (categoryRaw as FaqCategory)
    : "general";
  return {
    id: String(row.id),
    category,
    question: String(row.question ?? ""),
    answer: String(row.answer ?? ""),
    keywords: String(row.keywords ?? ""),
    enabled: row.enabled !== false,
    sortOrder: Number(row.sort_order ?? 100),
    updatedAt: String(row.updated_at ?? ""),
  };
}

function missingFaqTable(message: string) {
  return /tenant_faq_entries|schema cache|does not exist/i.test(message);
}

function fold(raw: string) {
  return raw
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

export async function probeTenantFaqTable(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("tenant_faq_entries").select("id").limit(1);
    if (!error) return true;
    return !missingFaqTable(error.message);
  } catch {
    return false;
  }
}

export async function listTenantFaq(tenantId?: string): Promise<TenantFaqEntry[]> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("tenant_faq_entries")
      .select("id, category, question, answer, keywords, enabled, sort_order, updated_at")
      .eq("tenant_id", id)
      .order("sort_order", { ascending: true })
      .limit(500);
    if (error) {
      if (missingFaqTable(error.message)) return [];
      throw new Error(error.message);
    }
    return (data ?? []).map((row) => mapRow(row as Record<string, unknown>));
  } catch {
    return [];
  }
}

export async function upsertTenantFaqEntry(input: {
  id?: string;
  tenantId?: string;
  category: string;
  question: string;
  answer: string;
  keywords?: string;
  enabled?: boolean;
  sortOrder?: number;
}): Promise<{ error: string | null; id: string | null }> {
  const tenantId = input.tenantId ?? (await getPilotTenantId());
  const category = CATEGORIES.has(input.category as FaqCategory)
    ? (input.category as FaqCategory)
    : "general";
  const question = input.question.trim().slice(0, 240);
  const answer = input.answer.trim().slice(0, 1200);
  if (!question || !answer) return { error: "Pregunta y respuesta son obligatorias.", id: null };

  const supabase = createAdminSupabase();
  const payload = {
    tenant_id: tenantId,
    category,
    question,
    answer,
    keywords: (input.keywords ?? "").trim().slice(0, 400),
    enabled: input.enabled !== false,
    sort_order: Math.max(0, Math.min(9999, Number(input.sortOrder ?? 100) || 100)),
    updated_at: new Date().toISOString(),
  };

  if (input.id) {
    const { error } = await supabase
      .from("tenant_faq_entries")
      .update(payload)
      .eq("tenant_id", tenantId)
      .eq("id", input.id);
    if (error) {
      if (missingFaqTable(error.message)) {
        return { error: "Falta la migración 024_whatsapp_bot_faq.sql.", id: null };
      }
      return { error: error.message, id: null };
    }
    return { error: null, id: input.id };
  }

  const { data, error } = await supabase
    .from("tenant_faq_entries")
    .insert(payload)
    .select("id")
    .maybeSingle();
  if (error) {
    if (missingFaqTable(error.message)) {
      return { error: "Falta la migración 024_whatsapp_bot_faq.sql.", id: null };
    }
    return { error: error.message, id: null };
  }
  return { error: null, id: data?.id ? String(data.id) : null };
}

export async function deleteTenantFaqEntry(
  id: string,
  tenantId?: string,
): Promise<{ error: string | null }> {
  const tid = tenantId ?? (await getPilotTenantId());
  const supabase = createAdminSupabase();
  const { error } = await supabase
    .from("tenant_faq_entries")
    .delete()
    .eq("tenant_id", tid)
    .eq("id", id);
  if (error) {
    if (missingFaqTable(error.message)) {
      return { error: "Falta la migración 024_whatsapp_bot_faq.sql." };
    }
    return { error: error.message };
  }
  return { error: null };
}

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

/** Mejor FAQ habilitada para el texto del cliente (keywords + pregunta). */
export function matchTenantFaq(
  entries: TenantFaqEntry[],
  raw: string,
): TenantFaqEntry | null {
  const q = fold(raw).trim();
  if (!q || entries.length === 0) return null;
  let best: { entry: TenantFaqEntry; score: number } | null = null;
  for (const entry of entries) {
    if (!entry.enabled || !entry.answer.trim()) continue;
    let score = 0;
    const keys = fold(entry.keywords)
      .split(/[,;|/]+/)
      .map((part) => part.trim())
      .filter(Boolean);
    for (const key of keys) {
      if (key.length >= 3 && q.includes(key)) score += key.length >= 6 ? 3 : 2;
    }
    const questionFold = fold(entry.question);
    for (const token of questionFold.split(/\s+/).filter((t) => t.length >= 4)) {
      if (q.includes(token)) score += 1;
    }
    if (score <= 0) continue;
    if (!best || score > best.score) best = { entry, score };
  }
  return best && best.score >= 2 ? best.entry : null;
}
