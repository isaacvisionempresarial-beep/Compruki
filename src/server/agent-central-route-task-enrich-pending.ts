import { listOpenProductQuestions } from "@/server/product-questions";
import { listPendingApprovals } from "@/server/agent-central-pending";
import { piece } from "@/server/agent-central-route-task-piece";
import type { SuggestedLink } from "@/server/agent-central-route-task-enrich-types";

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

export async function appendPendingHumansSummary(summary: string[]): Promise<void> {
  const pending = await listPendingApprovals();
  if (pending.length > 0) {
    const pedidos = pending.filter((item) => item.kind === "pedido").length;
    const borradores = pending.filter((item) => item.kind === "borrador").length;
    const preguntas = pending.filter((item) => item.kind === "pregunta").length;
    const seguimientos = pending.filter((item) => item.kind === "seguimiento").length;
    const parts = [
      piece(pedidos, "pedido", "pedidos"),
      piece(borradores, "borrador", "borradores"),
      piece(preguntas, "pregunta", "preguntas"),
      piece(seguimientos, "seguimiento", "seguimientos"),
    ].filter(Boolean);
    summary.push(`Pendientes humanos: ${parts.join(", ")}.`);
  } else {
    summary.push("Pendientes humanos: no hay pedidos, borradores, preguntas ni seguimientos en espera.");
  }
}