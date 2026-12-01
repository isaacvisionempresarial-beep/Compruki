import type { ExplorerShortlist } from "@/server/agent-explorer-types";
import { rememberExplorerShortlist } from "@/server/agent-explorer-types";
import { parseOpenAIExplorerPlan } from "@/server/agent-explorer-openai-parse";
import { buildRankedExplorerShortlist } from "@/server/agent-explorer-openai-rank-build";

export async function rankExplorerWithOpenAI(local: ExplorerShortlist): Promise<ExplorerShortlist> {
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
    return buildRankedExplorerShortlist(local, parsed, completion.costEstimateCop);
  } catch {
    rememberExplorerShortlist(local);
    return local;
  }
}
