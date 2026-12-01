import type { FollowupStageId } from "@/lib/crm-pipeline";
import {
  missingCrmProColumn,
  type FollowupPriority,
} from "@/server/followups-core";
import { insertFollowupWithoutProColumns } from "@/server/followups-mutate-create-insert-fallback";
import { followupInsertErrorMessage } from "@/server/followups-mutate-create-insert-error";
import { insertFollowupWithProColumns } from "@/server/followups-mutate-create-insert-pro";
import { buildFollowupInsertBase } from "@/server/followups-mutate-create-insert-base";

export async function insertFollowupWithFallback(input: {
  tenantId: string;
  phone: string;
  customerName: string;
  orderNumber: string;
  note: string;
  stage: FollowupStageId;
  createdBy: string;
  assignedTo: string;
  dueAt: string | null;
  priority: FollowupPriority;
}): Promise<{ error: string | null; id: string | null; syncWarning?: string | null }> {
  const base = buildFollowupInsertBase(input);

  const pro = await insertFollowupWithProColumns({
    tenantId: input.tenantId,
    phone: input.phone,
    stage: input.stage,
    base,
    assignedTo: input.assignedTo,
    dueAt: input.dueAt,
    priority: input.priority,
  });
  if (!pro.error) {
    return { error: null, id: pro.id, syncWarning: pro.syncWarning };
  }

  if (missingCrmProColumn(pro.error.message)) {
    return insertFollowupWithoutProColumns({
      tenantId: input.tenantId,
      phone: input.phone,
      base,
    });
  }

  return { error: followupInsertErrorMessage(pro.error.message), id: null };
}
