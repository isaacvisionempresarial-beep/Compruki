"use server";

import { redirect } from "next/navigation";
import { orderFocusHref } from "@/lib/store-order";
import { generateFollowupPriority } from "@/server/agent-followup-priority";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { isFollowupStageId, normalizeFollowupStage } from "@/lib/crm-pipeline";
import {
  createFollowup,
  moveFollowupStage,
  resolveFollowup,
  updateFollowupMeta,
  type FollowupPriority,
} from "@/server/followups";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

function requireCrmAccess() {
  return assertPanelAccess().then((access) => {
    if (!access) return null;
    if (!hasPermission(access, "whatsapp_manage")) return null;
    return access;
  });
}

function readPriority(raw: string): FollowupPriority {
  const value = raw.trim().toLowerCase();
  if (value === "low" || value === "high") return value;
  return "normal";
}

function localDayIso(offsetDays = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

function readBoardFilter(formData?: FormData) {
  const raw = String(formData?.get("f") ?? "").trim().toLowerCase();
  if (raw === "mine" || raw === "overdue" || raw === "today" || raw === "high") return raw;
  return "";
}

function clientesRedirect(extra: Record<string, string> = {}, formData?: FormData) {
  const sp = new URLSearchParams(extra);
  const boardF = readBoardFilter(formData);
  if (boardF && !sp.has("f")) sp.set("f", boardF);
  const query = sp.toString();
  return query ? `/panel/clientes?${query}` : "/panel/clientes";
}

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
  const priority = readPriority(String(formData.get("priority") ?? "normal"));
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
  const priority = readPriority(String(formData.get("priority") ?? "normal"));
  const dueAt =
    duePreset === "today"
      ? localDayIso(0)
      : duePreset === "tomorrow"
        ? localDayIso(1)
        : duePreset === "plus2"
          ? localDayIso(2)
          : duePreset === "plus7"
            ? localDayIso(7)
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

export async function prioritizeFollowupsAction() {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const policy = await evaluateAgentPolicy("AG-07");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-07",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirect(clientesRedirect({ agente: "AG-07", agenteError: policy.reason.slice(0, 280) }));
  }

  const pack = await generateFollowupPriority();
  const via = pack.via === "openai" ? "openai" : "plantilla";

  await recordAgentRun({
    agentId: "AG-07",
    status: "succeeded",
    costEstimateCop: pack.costEstimateCop,
    summary: [
      `Clientes priorizar ${via}`,
      `${pack.suggestions.length} sugerencia(s)`,
      "no creó tareas ni envió",
    ].join(" · "),
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirect(clientesRedirect({ prioridad: "1" }));
}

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
