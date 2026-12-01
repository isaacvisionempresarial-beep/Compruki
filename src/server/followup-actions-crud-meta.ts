"use server";

import { redirect } from "next/navigation";
import { isFollowupStageId } from "@/lib/crm-pipeline";
import { moveFollowupStage, updateFollowupMeta } from "@/server/followups";
import {
  clientesRedirect,
  followupLocalDayIso,
  readFollowupPriority,
  requireCrmAccess,
} from "@/server/followup-actions-shared";

export async function moveFollowupStageAction(formData: FormData) {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const id = String(formData.get("id") ?? "").trim();
  const stageRaw = String(formData.get("stage") ?? "").trim();
  if (!isFollowupStageId(stageRaw)) {
    redirect(clientesRedirect({ error: "Etapa no válida." }, formData));
  }

  const result = await moveFollowupStage({ id, stage: stageRaw });
  if (result.error) {
    redirect(clientesRedirect({ error: result.error.slice(0, 200) }, formData));
  }
  redirect(
    clientesRedirect(
      {
        movido: "1",
        ...(result.syncWarning ? { aviso: "sync" } : {}),
      },
      formData,
    ),
  );
}

export async function updateFollowupMetaAction(formData: FormData) {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const id = String(formData.get("id") ?? "").trim();
  const assignedTo = String(formData.get("assignedTo") ?? "");
  const dueAtRaw = String(formData.get("dueAt") ?? "").trim();
  const duePreset = String(formData.get("duePreset") ?? "").trim();
  const priority = readFollowupPriority(String(formData.get("priority") ?? "normal"));
  const dueAt =
    duePreset === "today"
      ? followupLocalDayIso(0)
      : duePreset === "tomorrow"
        ? followupLocalDayIso(1)
        : duePreset === "plus2"
          ? followupLocalDayIso(2)
          : duePreset === "plus7"
            ? followupLocalDayIso(7)
            : duePreset === "clear"
              ? null
              : dueAtRaw || null;

  const result = await updateFollowupMeta({
    id,
    assignedTo,
    dueAt,
    priority,
  });
  if (result.error) {
    redirect(clientesRedirect({ error: result.error.slice(0, 200) }, formData));
  }
  redirect(
    clientesRedirect(
      {
        movido: "1",
        ...(result.syncWarning ? { aviso: "sync" } : {}),
      },
      formData,
    ),
  );
}