"use server";

import { revalidatePath } from "next/cache";
import { updateFollowupMeta } from "@/server/followups";
import {
  dueAtFromInboxPreset,
  readInboxFollowupPriority,
} from "@/server/whatsapp-inbox-crm-actions-shared";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

function revalidateInboxCrm() {
  revalidatePath("/panel/inbox");
  revalidatePath("/panel/clientes");
  revalidatePath("/panel");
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
  const dueAt = dueAtFromInboxPreset(duePreset, dueAtRaw);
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
    revalidateInboxCrm();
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
    revalidateInboxCrm();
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