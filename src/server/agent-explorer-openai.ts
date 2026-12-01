import {
  buildLocalExplorerBullets,
  searchLocalCatalog,
} from "@/server/agent-explorer-local";
import type { ExplorerProduct, ExplorerShortlist } from "@/server/agent-explorer-types";
import { rememberExplorerShortlist } from "@/server/agent-explorer-types";
import { parseOpenAIExplorerPlan } from "@/server/agent-explorer-openai-parse";

export { parseOpenAIExplorerPlan } from "@/server/agent-explorer-openai-parse";

/**
 * AG-02 · busca local y, si OpenAI responde, reordena y resume.
 * No importa productos ni escribe el catálogo.
 */
export async function exploreCatalog(query = "", category = ""): Promise<ExplorerShortlist> {
  const local = await searchLocalCatalog(query, category);
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured() || local.results.length === 0) {
    rememberExplorerShortlist(local);
    return local;
  }

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const payload = local.results.slice(0, 24).map((row) => ({
      sku: row.sku,
      title: row.title,
      category: row.category,
      price: row.price,
      margin: row.margin,
      published: row.published,
      available: row.available,
      variants: row.variants.slice(0, 6),
    }));
    const system = [
      "Eres el Explorador de COMPRUKI (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {skus:string[], bullets:string[]}.",
      "skus: orden de relevancia usando SOLO los SKU del usuario (puedes omitir algunos).",
      "bullets: 1 a 3 frases cortas sobre la shortlist. No inventes productos ni stock.",
      "No menciones Dropi, OpenAI ni proveedores. Español colombiano claro.",
      "Recuerda: es catálogo local; Buscar no cambia el catálogo ni el precio.",
    ].join(" ");
    const completion = await chatJsonCompletion({
      system,
      user: JSON.stringify({
        query: local.query || null,
        category: local.category || null,
        products: payload,
      }),
      maxTokens: 450,
    });
    if (!completion.ok) {
      rememberExplorerShortlist(local);
      return local;
    }
    const parsed = parseOpenAIExplorerPlan(completion.text, local.results);
    if (!parsed) {
      rememberExplorerShortlist(local);
      return local;
    }

    const bySku = new Map(local.results.map((row) => [row.sku, row]));
    const ranked: ExplorerProduct[] = [];
    for (const sku of parsed.skus) {
      const row = bySku.get(sku);
      if (row) {
        ranked.push(row);
        bySku.delete(sku);
      }
    }
    for (const row of local.results) {
      if (bySku.has(row.sku)) ranked.push(row);
    }

    const shortlist: ExplorerShortlist = {
      ...local,
      results: ranked,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
      bullets:
        parsed.bullets.length > 0
          ? parsed.bullets
          : buildLocalExplorerBullets(ranked, local.query, local.category),
    };
    rememberExplorerShortlist(shortlist);
    return shortlist;
  } catch {
    rememberExplorerShortlist(local);
    return local;
  }
}