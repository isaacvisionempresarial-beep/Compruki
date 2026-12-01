"use server";

import { resolveFollowup } from "@/server/followups";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";
import {
  packResolveFollowupError,
  packResolveFollowupResult,
  revalidateInboxCrm,
} from "@/server/whatsapp-inbox-crm-actions-resolve-done-helpers";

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
    revalidateInboxCrm();
    return packResolveFollowupResult(access.tenantId, conversationId, status);
  } catch (error) {
    return packResolveFollowupError(access.tenantId, conversationId, error);
  }
}
