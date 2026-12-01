"use server";

import { redirect } from "next/navigation";
import { normalizeFollowupStage } from "@/lib/crm-pipeline";
import { createFollowup } from "@/server/followups";
import {
  readFollowupPriority,
  requireCrmAccess,
} from "@/server/followup-actions-shared";
import { redirectAfterCreateFollowup } from "@/server/followup-actions-crud-create-redirect";

export { resolveFollowupAction } from "@/server/followup-actions-crud-resolve";

export async function createFollowupAction(formData: FormData) {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const phone = String(formData.get("phone") ?? "").trim();
  const customerName = String(formData.get("customerName") ?? "").trim();
  const orderNumber = String(formData.get("orderNumber") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();
  const stage = normalizeFollowupStage(String(formData.get("stage") ?? "nuevo"));
  const assignedTo = String(formData.get("assignedTo") ?? "").trim();
  const dueAt = String(formData.get("dueAt") ?? "").trim() || null;
  const priority = readFollowupPriority(String(formData.get("priority") ?? "normal"));
  const from = String(formData.get("from") ?? "").trim();

  const result = await createFollowup({
    phone,
    customerName,
    orderNumber,
    note,
    stage,
    assignedTo,
    dueAt,
    priority,
    createdBy: access.actorName,
  });

  redirectAfterCreateFollowup({
    from,
    orderNumber,
    error: result.error,
    syncWarning: result.syncWarning,
    formData,
  });
}
