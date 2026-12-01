import type { ProductFacts } from "@/server/agent-content-types";

export const CONTENT_DRAFT_SYSTEM = [
  "Eres el Creador de contenido de COMPRUKI (tienda Colombia).",
  "Devuelve SOLO JSON con clave drafts: array de 3 objetos {channel,title,body,cta}.",
  "channels exactos: ficha, anuncio, whatsapp.",
  "Usa únicamente los hechos del usuario. No inventes stock, medidas, materiales ni promesas.",
  "No menciones Dropi, OpenAI ni proveedores. Español colombiano claro.",
  "Pagas al recibir. Envío aparte. Nadie cobra en la tienda web.",
  "title ≤ 80 caracteres, body ≤ 600, cta ≤ 40.",
].join(" ");

export function contentDraftUserPayload(facts: ProductFacts) {
  return JSON.stringify({
    sku: facts.sku,
    title: facts.title,
    category: facts.category,
    priceLabel: facts.priceLabel,
    published: facts.published,
    available: facts.available,
    variants: facts.variants,
    sizeKind: facts.sizeKind,
    description: facts.description.slice(0, 800),
    highlights: facts.highlights.slice(0, 500),
    brandNotes: facts.brandNotes,
  });
}
