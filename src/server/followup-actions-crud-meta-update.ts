"use server";

import { redirect } from "next/navigation";
import { updateFollowupMeta } from "@/server/followups";
import { clientesRedirect, followupLocalDayIso, readFollowupPriority, requireCrmAccess } from "@/server/followup-actions-shared";

export async function updateFollowupMetaAction(formData: FormData) {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const id = String(formData.get("id") ?? "").trim();
  const assignedTo = String(formData.get("assignedTo") ?? "");
  const dueAtRaw = String(formData.get("dueAt") ?? "").trim();
  const duePreset = String(formData.get("duePreset") ?? "").trim();
  const priority = readFollowupPriority(String(formData.get("priority") ?? "normal"));
  const presetDays = new Map([["today", 0], ["tomorrow", 1], ["plus2", 2], ["plus7", 7]]).get(duePreset);
  const dueAt = presetDays !== undefined ? followupLocalDayIso(presetDays) : duePreset === "clear" ? null : dueAtRaw || null;

  const result = await updateFollowupMeta({ id, assignedTo, dueAt, priority });
  if (result.error) redirect(clientesRedirect({ error: result.error.slice(0, 200) }, formData));
  redirect(clientesRedirect({ movido: "1", ...(result.syncWarning ? { aviso: "sync" } : {}) }, formData));
}
