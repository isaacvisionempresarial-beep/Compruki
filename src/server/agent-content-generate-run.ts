import type { DraftPack } from "@/server/agent-content-types";
import { getProductFacts } from "@/server/agent-content-facts";
import { parseOpenAIDrafts } from "@/server/agent-content-generate-parse";
import {
  rememberContentPreview,
  templatePack,
} from "@/server/agent-content-generate-template";

/** AG-03 · genera con OpenAI si responde; si no, plantilla. Solo hechos de catálogo. */
export async function generateContentDrafts(sku: string): Promise<DraftPack | null> {
  const facts = await getProductFacts(sku);
  if (!facts) return null;

  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    const pack = templatePack(facts);
    rememberContentPreview(facts.sku, pack);
    return pack;
  }

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const system = [
      "Eres el Creador de contenido de COMPRUKI (tienda Colombia).",
      "Devuelve SOLO JSON con clave drafts: array de 3 objetos {channel,title,body,cta}.",
      "channels exactos: ficha, anuncio, whatsapp.",
      "Usa únicamente los hechos del usuario. No inventes stock, medidas, materiales ni promesas.",
      "No menciones Dropi, OpenAI ni proveedores. Español colombiano claro.",
      "Pagas al recibir. Envío aparte. Nadie cobra en la tienda web.",
      "title ≤ 80 caracteres, body ≤ 600, cta ≤ 40.",
    ].join(" ");

    const user = JSON.stringify({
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

    const completion = await chatJsonCompletion({ system, user, maxTokens: 1000 });
    if (!completion.ok) {
      const pack = templatePack(facts);
      rememberContentPreview(facts.sku, pack);
      return pack;
    }

    const parsed = parseOpenAIDrafts(completion.text, facts);
    if (!parsed) {
      const pack = templatePack(facts);
      rememberContentPreview(facts.sku, pack);
      return pack;
    }

    const pack: DraftPack = {
      facts,
      drafts: parsed,
      costEstimateCop: completion.costEstimateCop,
      via: "openai",
    };
    rememberContentPreview(facts.sku, pack);
    return pack;
  } catch {
    const pack = templatePack(facts);
    rememberContentPreview(facts.sku, pack);
    return pack;
  }
}