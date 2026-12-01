import { FOLLOWUP_OPEN_STAGES, type FollowupStageId } from "@/lib/crm-pipeline-stages-defs";

export function nextFollowupStages(stage: FollowupStageId): FollowupStageId[] {
  const order = FOLLOWUP_OPEN_STAGES.map((item) => item.id);
  const index = order.indexOf(stage);
  if (index < 0) return ["contactar"];
  const next = order[index + 1];
  const prev = order[Math.max(0, index - 1)];
  const options = new Set<FollowupStageId>();
  if (next) options.add(next);
  if (prev && prev !== stage) options.add(prev);
  for (const id of order) {
    if (options.size >= 3) break;
    if (id !== stage) options.add(id);
  }
  return [...options];
}

/** Siguiente etapa hacia adelante en el pipeline; null en la última. */
export function forwardFollowupStage(stage: FollowupStageId): FollowupStageId | null {
  const order = FOLLOWUP_OPEN_STAGES.map((item) => item.id);
  const index = order.indexOf(stage);
  if (index < 0) return "contactar";
  return order[index + 1] ?? null;
}
