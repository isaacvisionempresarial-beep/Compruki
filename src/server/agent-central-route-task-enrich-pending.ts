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
  if (sku) {
    suggestedLinks.push({
      label: `Ficha ${sku}`,
      href: `/panel/catalogo/${encodeURIComponent(sku)}#preguntas-abiertas`,
    });
  } else if (forSku[0]) {
    suggestedLinks.push({
      label: `Ficha ${forSku[0].productSku}`,
      href: `/panel/catalogo/${encodeURIComponent(forSku[0].productSku)}#preguntas-abiertas`,
    });
  }
}
