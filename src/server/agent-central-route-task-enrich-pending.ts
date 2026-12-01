import { listOpenProductQuestions } from "@/server/product-questions";
import type { SuggestedLink } from "@/server/agent-central-route-task-enrich-types";

export { appendPendingHumansSummary } from "@/server/agent-central-route-task-enrich-pending-humans";

export async function enrichProductQuestions(
  sku: string,
  wantsQuestions: boolean,
  summary: string[],
  suggestedLinks: SuggestedLink[],
): Promise<void> {
  if (!wantsQuestions) return;

  const openQuestions = await listOpenProductQuestions(8);
  const forSku = sku ? openQuestions.filter((item) => item.productSku === sku) : openQuestions;
  summary.push(
    forSku.length > 0
      ? `Preguntas de ficha: ${forSku.length} abiertas${sku ? ` en ${sku}` : ""}. Usa Generar borrador IA (AG-05).`
      : sku
        ? `Preguntas de ficha: no hay abiertas en ${sku}.`
        : "Preguntas de ficha: revisa Pendientes humanos o la ficha del SKU.",
  );
  suggestedLinks.push({ label: "Pendientes humanos", href: "/panel/agentes#pendientes-humanos" });
  const ficha = sku || forSku[0]?.productSku;
  if (ficha) {
    suggestedLinks.push({ label: `Ficha ${ficha}`, href: `/panel/catalogo/${encodeURIComponent(ficha)}#preguntas-abiertas` });
  }
}
