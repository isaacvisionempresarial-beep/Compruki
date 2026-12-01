import { isFollowupStageId, type FollowupStageId } from "@/lib/crm-pipeline";
import { runMoveFollowupStage } from "@/server/followups-mutate-stage-run";

export async function moveFollowupStage(input: {
  id: string;
  stage: FollowupStageId;
}): Promise<{ error: string | null; syncWarning?: string | null }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };
  if (!isFollowupStageId(input.stage)) return { error: "Etapa no válida." };

  try {
    return await runMoveFollowupStage({ id, stage: input.stage });
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo mover el seguimiento.",
    };
  }
}
