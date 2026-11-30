"use server";

import { redirect } from "next/navigation";
import { orderFocusHref } from "@/lib/store-order";
import { isFollowupStageId, normalizeFollowupStage } from "@/lib/crm-pipeline";
import { createFollowup, moveFollowupStage, resolveFollowup, updateFollowupMeta } from "@/server/followups";
import {
  clientesRedirect,
  followupLocalDayIso,
  readFollowupPriority,
  requireCrmAccess,
} from "@/server/followup-actions-shared";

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

  if (from === "pedido" && orderNumber) {
    if (result.error) {
      redirect(
        `${orderFocusHref(orderNumber)}?seguimientoError=${encodeURIComponent(result.error.slice(0, 200))}#pedido-crm`,
      );
    }
    redirect(`${orderFocusHref(orderNumber)}?seguimiento=1#pedido-crm`);
  }

  if (result.error) {
    redirect(clientesRedirect({ error: result.error.slice(0, 200) }, formData));
  }
  redirect(
    clientesRedirect(
      {
        creado: "1",
        ...(result.syncWarning ? { aviso: "sync" } : {}),
      },
      formData,
    ),
  );
}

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