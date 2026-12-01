import type { generateContentDrafts } from "@/server/agent-content";
import { recordAgentRun } from "@/server/agent-runs";

type PackedDrafts = Awaited<ReturnType<typeof generateContentDrafts>>;

export async function recordContentDraftsRun(
  packed: PackedDrafts,
  sku: string,
  actor: { userId: string; actorName: string },
) {
  const channels = packed?.drafts.map((draft) => draft.channel) ?? [];
  const via = packed?.via ?? "plantilla";
  await recordAgentRun({
    agentId: "AG-03",
    status: packed ? "succeeded" : "failed",
    costEstimateCop: packed?.costEstimateCop ?? 0,
    summary: packed
      ? `Creador ${via} · ${sku} · ${channels.join(", ") || "ninguno"} · no se guardaron ni se publicaron. El precio no cambió`
      : `Creador · SKU ${sku} no encontrado en catálogo local`,
    createdBy: actor.userId,
    actorName: actor.actorName,
  });
}
