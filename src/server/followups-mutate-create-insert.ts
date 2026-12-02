import { missingCrmProColumn } from "@/server/followups-core";
import { insertFollowupWithoutProColumns } from "@/server/followups-mutate-create-insert-fallback";
import { followupInsertErrorMessage } from "@/server/followups-mutate-create-insert-error";
import { insertFollowupWithProColumns } from "@/server/followups-mutate-create-insert-pro";
import { buildFollowupInsertBase } from "@/server/followups-mutate-create-insert-base";
import type { FollowupInsertInput, FollowupInsertResult } from "@/server/followups-mutate-create-insert-types";
export async function insertFollowupWithFallback(input: FollowupInsertInput): Promise<FollowupInsertResult> {
  const base = buildFollowupInsertBase(input);
  const pro = await insertFollowupWithProColumns({ tenantId: input.tenantId, phone: input.phone, stage: input.stage, base, assignedTo: input.assignedTo, dueAt: input.dueAt, priority: input.priority });
  if (!pro.error) return { error: null, id: pro.id, syncWarning: pro.syncWarning };
  if (missingCrmProColumn(pro.error.message)) return insertFollowupWithoutProColumns({ tenantId: input.tenantId, phone: input.phone, base });
  return { error: followupInsertErrorMessage(pro.error.message), id: null };
}
