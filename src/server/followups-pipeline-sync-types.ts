import { type FollowupStageId } from "@/lib/crm-pipeline";

export type FollowupSyncInput = {
  tenantId: string; phone: string; assignedTo?: string; stage?: FollowupStageId;
  /** Dueño previo del chat; con assignScope soft solo se tocan libres o de este dueño. */
  previousAssignedTo?: string; assignScope?: "all" | "soft";
  /** Etapa previa del chat; con stageScope soft solo se tocan seguimientos en esa etapa. */
  previousStage?: FollowupStageId; stageScope?: "all" | "soft";
};
