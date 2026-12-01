import { recordAgentRun } from "@/server/agent-runs";
import type { generateAnalystReading } from "@/server/agent-tools";

export function readAnalystForm(formData: FormData) {
  const field = (name: string) => String(formData.get(name) ?? "").trim();
  const filters = { q: field("q"), categoria: field("categoria"), sku: field("sku") };
  return { focusSku: field("marginSku").toUpperCase(), filters, toRentabilidad: field("returnTo") === "rentabilidad" };
}

export async function recordAnalystRun(
  reading: Awaited<ReturnType<typeof generateAnalystReading>>, focusSku: string, who: { createdBy: string; actorName: string },
) {
  const missingFocus = Boolean(focusSku) && reading.bullets.some((line) => line.includes("no está en el catálogo"));
  await recordAgentRun({
    agentId: "AG-04", status: missingFocus ? "failed" : "succeeded", costEstimateCop: reading.costEstimateCop, ...who,
    summary: [`Analista ${reading.via === "openai" ? "openai" : "cifras"}`, focusSku ? `SKU ${focusSku}` : "catálogo completo", ...reading.bullets.slice(0, 3)].join(" · "),
  });
}
