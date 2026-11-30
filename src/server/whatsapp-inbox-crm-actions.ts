"use server";

import { revalidatePath } from "next/cache";
import { isFollowupStageId } from "@/lib/crm-pipeline";
import { normalizeCrmPhone, recentOrdersForPhone } from "@/lib/crm-contacts";
import {
  createFollowup,
  moveFollowupStage,
  resolveFollowup,
  updateFollowupMeta,
  type FollowupPriority,
} from "@/server/followups";
import { listOrders } from "@/server/order-store";
import { getInboxConversation } from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export async function resolveInboxFollowupAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const statusRaw = String(formData.get("status") || "done").trim();
  const status = statusRaw === "dismissed" ? "dismissed" : "done";
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  try {
    const result = await resolveFollowup({
      id: followupId,
      status,
      resolvedBy: access.actorName,
    });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: null,
      ok: status === "done" ? "Seguimiento marcado como hecho." : "Seguimiento descartado.",
      draft: null,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo cerrar el seguimiento.",
      ok: null,
      draft: null,
    };
  }
}

function readInboxFollowupPriority(raw: string): FollowupPriority {
  if (raw === "low" || raw === "high") return raw;
  return "normal";
}

export async function moveInboxFollowupStageAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const stageRaw = String(formData.get("stage") || "").trim();
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  if (!isFollowupStageId(stageRaw)) return emptyInboxAction("Etapa no válida.");
  try {
    const result = await moveFollowupStage({ id: followupId, stage: stageRaw });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: null,
      ok: result.syncWarning || "Etapa CRM actualizada.",
      draft: null,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo mover la etapa.",
      ok: null,
      draft: null,
    };
  }
}

function localDayIso(offsetDays = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

export async function updateInboxFollowupMetaAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const duePreset = String(formData.get("duePreset") || "").trim();
  const dueAtRaw = String(formData.get("dueAt") || "").trim();
  const priority = readInboxFollowupPriority(String(formData.get("priority") || "normal"));
  const assignedTo = String(formData.get("assignedTo") || "");
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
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
  try {
    const result = await updateFollowupMeta({
      id: followupId,
      dueAt,
      priority,
      assignedTo,
    });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, conversationId || null);
    if (result.syncWarning) {
      return { ...data, error: null, ok: result.syncWarning, draft: null };
    }
    const ok =
      duePreset === "today"
        ? "Vence hoy."
        : duePreset === "tomorrow"
          ? "Vence mañana."
          : duePreset === "plus2"
            ? "Vence en 2 días."
            : duePreset === "plus7"
              ? "Vence en 7 días."
              : duePreset === "clear"
                ? "Sin fecha de vencimiento."
                : "Seguimiento actualizado.";
    return { ...data, error: null, ok, draft: null };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo actualizar el seguimiento.",
      ok: null,
      draft: null,
    };
  }
}

export async function updateInboxFollowupNoteAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const note = String(formData.get("note") || "");
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  try {
    const result = await updateFollowupMeta({ id: followupId, note });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, conversationId || null);
    return { ...data, error: null, ok: "Nota CRM actualizada.", draft: null };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo actualizar la nota.",
      ok: null,
      draft: null,
    };
  }
}

export async function createFollowupFromInboxAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const conversation = await getInboxConversation(access.tenantId, conversationId);
  if (!conversation) {
    const data = await pack(access.tenantId, null);
    return { error: "Conversación no encontrada.", ok: null, ...data };
  }
  const note = String(formData.get("note") || "").trim() || "Seguimiento desde Inbox WhatsApp";
  const duePreset = String(formData.get("duePreset") || "").trim();
  const dueAtRaw = String(formData.get("dueAt") || "").trim();
  const dueAt =
    duePreset === "today"
      ? localDayIso(0)
      : duePreset === "tomorrow"
        ? localDayIso(1)
        : duePreset === "plus2"
          ? localDayIso(2)
          : duePreset === "plus7"
            ? localDayIso(7)
            : dueAtRaw || null;
  const priority = readInboxFollowupPriority(String(formData.get("priority") || "normal"));
  const assignSelf = String(formData.get("assignSelf") || "") === "1";
  const localPhone =
    conversation.phone.startsWith("57") && conversation.phone.length === 12
      ? conversation.phone.slice(2)
      : conversation.phone;
  const phoneKey = normalizeCrmPhone(localPhone) || localPhone;
  const orders = await listOrders().catch(() => []);
  const latestOrder = recentOrdersForPhone(orders, conversation.phone).shown[0];
  const result = await createFollowup({
    phone: phoneKey,
    customerName: conversation.contactName || conversation.phone,
    orderNumber: latestOrder?.number || "",
    note,
    stage: conversation.pipelineStage,
    createdBy: access.actorName,
    dueAt,
    priority,
    assignedTo: assignSelf ? access.user.id : "",
  });
  const data = await pack(access.tenantId, conversationId);
  if (result.error) return { error: result.error, ok: null, ...data };
  revalidatePath("/panel/inbox");
  revalidatePath("/panel/clientes");
  if (result.syncWarning) {
    return { error: null, ok: result.syncWarning, ...data };
  }
  const ok =
    duePreset === "tomorrow"
      ? "Seguimiento creado · vence mañana."
      : duePreset === "today"
        ? "Seguimiento creado · vence hoy."
        : duePreset === "plus2"
          ? "Seguimiento creado · vence en 2 días."
          : duePreset === "plus7"
            ? "Seguimiento creado · vence en 7 días."
            : "Seguimiento creado.";
  return { error: null, ok, ...data };
}

