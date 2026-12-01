"use server";

import { redirect } from "next/navigation";
import { resolveFollowup } from "@/server/followups";
import { clientesRedirect, requireCrmAccess } from "@/server/followup-actions-shared";

export async function resolveFollowupAction(formData: FormData) {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const id = String(formData.get("id") ?? "").trim();
  const statusRaw = String(formData.get("status") ?? "done").trim();
  const status = statusRaw === "dismissed" ? "dismissed" : "done";

  const result = await resolveFollowup({
    id,
    status,
    resolvedBy: access.actorName,
  });

  if (result.error) {
    redirect(clientesRedirect({ error: result.error.slice(0, 200) }, formData));
  }
  redirect(clientesRedirect({ cerrado: "1" }, formData));
}
