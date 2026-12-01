"use server";

import { redirect } from "next/navigation";
import { normalizeFollowupStage } from "@/lib/crm-pipeline";
import { createFollowup } from "@/server/followups";
import { clientesRedirect, requireCrmAccess } from "@/server/followup-actions-shared";

export async function createSuggestedFollowupAction(formData: FormData) {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const phone = String(formData.get("phone") ?? "").trim();
  const customerName = String(formData.get("customerName") ?? "").trim();
  const orderNumber = String(formData.get("orderNumber") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();
  const stage = normalizeFollowupStage(String(formData.get("stage") ?? "nuevo"));

  const result = await createFollowup({
    phone,
    customerName,
    orderNumber,
    note,
    stage,
    createdBy: access.actorName,
  });

  if (result.error) {
    redirect(clientesRedirect({ error: result.error.slice(0, 200), prioridad: "1" }, formData));
  }
  redirect(
    clientesRedirect(
      {
        creado: "1",
        prioridad: "1",
        ...(result.syncWarning ? { aviso: "sync" } : {}),
      },
      formData,
    ),
  );
}
