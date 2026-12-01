"use server";
import { redirect } from "next/navigation";
import { normalizeFollowupStage } from "@/lib/crm-pipeline";
import { createFollowup } from "@/server/followups";
import { readFollowupPriority, requireCrmAccess } from "@/server/followup-actions-shared";
import { redirectAfterCreateFollowup } from "@/server/followup-actions-crud-create-redirect";
export { resolveFollowupAction } from "@/server/followup-actions-crud-resolve";
export async function createFollowupAction(formData: FormData) {
  const access = await requireCrmAccess(); if (!access) redirect("/ingresar?error=sin-acceso");
  const text = (key: string) => String(formData.get(key) ?? "").trim();
  const phone = text("phone"), customerName = text("customerName"), orderNumber = text("orderNumber"), note = text("note"), assignedTo = text("assignedTo"), from = text("from");
  const stage = normalizeFollowupStage(String(formData.get("stage") ?? "nuevo")), dueAt = text("dueAt") || null, priority = readFollowupPriority(String(formData.get("priority") ?? "normal"));
  const result = await createFollowup({ phone, customerName, orderNumber, note, stage, assignedTo, dueAt, priority, createdBy: access.actorName });
  redirectAfterCreateFollowup({ from, orderNumber, error: result.error, syncWarning: result.syncWarning, formData });
}
