import {
  type ContentDraft,
  type DraftPack,
  type ProductFacts,
} from "@/server/agent-content-types";
import {
  firstNonEmptyLine,
  getProductFacts,
} from "@/server/agent-content-facts";

const previewCache = new Map<string, { at: number; pack: DraftPack }>();
const PREVIEW_TTL_MS = 15 * 60_000;

export function templatePack(facts: ProductFacts): DraftPack {
  const variantLine =
    facts.variants.length > 0
      ? `Opciones: ${facts.variants.slice(0, 6).join(", ")}${facts.variants.length > 6 ? "…" : ""}.`
      : "Sin variantes registradas.";

  const highlightLine =
    firstNonEmptyLine(facts.highlights) || firstNonEmptyLine(facts.description) || "Revisa la ficha antes de publicar.";

  const drafts: ContentDraft[] = [
    {
      channel: "ficha",
      title: facts.title,
      body: [
        facts.description.trim() || `${facts.title} en ${facts.category || "el catálogo"}.`,
        highlightLine,
        variantLine,
        `Precio: ${facts.priceLabel}. Pagas al recibir. El envío se acuerda aparte.`,
      ].join("\n\n"),
      cta: "Ver producto",
      source: "plantilla",
    },
    {
      channel: "anuncio",
      title: `${facts.title} · ${facts.priceLabel}`,
      body: [
        highlightLine,
        variantLine,
        `Precio ${facts.priceLabel}. Contra entrega. Envío por confirmar.`,
        "Información del catálogo local de COMPRUKI.",
      ].join(" "),
      cta: "Pedir ahora",
      source: "plantilla",
    },
    {
      channel: "whatsapp",
      title: `Consulta ${facts.sku}`,
      body: [
        `Hola, te escribo por ${facts.title} (${facts.sku}).`,
        `Va en ${facts.priceLabel}, pago contra entrega.`,
        variantLine,
        "¿Te confirmo disponibilidad y datos de envío?",
      ].join(" "),
      cta: "Quiero pedirlo",
      source: "plantilla",
    },
  ];

  return { facts, drafts, costEstimateCop: 0, via: "plantilla" };
}

/** Borradores plantilla a partir de hechos verificables. No usa OpenAI. */
export async function buildTemplateDrafts(sku: string): Promise<{ facts: ProductFacts; drafts: ContentDraft[] } | null> {
  const facts = await getProductFacts(sku);
  if (!facts) return null;
  const pack = templatePack(facts);
  return { facts: pack.facts, drafts: pack.drafts };
}

function previewKey(sku: string) {
  return sku.trim().toUpperCase();
}

export function rememberContentPreview(sku: string, pack: DraftPack) {
  previewCache.set(previewKey(sku), { at: Date.now(), pack });
}

export async function getContentDraftPreview(sku: string): Promise<DraftPack | null> {
  const key = previewKey(sku);
  if (!key) return null;
  const cached = previewCache.get(key);
  if (cached && Date.now() - cached.at < PREVIEW_TTL_MS) return cached.pack;

  const facts = await getProductFacts(key);
  if (!facts) return null;
  return templatePack(facts);
}