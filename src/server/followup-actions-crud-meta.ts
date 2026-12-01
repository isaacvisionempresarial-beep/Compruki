"use server";

import { redirect } from "next/navigation";
import { isFollowupStageId } from "@/lib/crm-pipeline";
import { moveFollowupStage } from "@/server/followups";
import { clientesRedirect, requireCrmAccess } from "@/server/followup-actions-shared";

export { updateFollowupMetaAction } from "@/server/followup-actions-crud-meta-update";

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
