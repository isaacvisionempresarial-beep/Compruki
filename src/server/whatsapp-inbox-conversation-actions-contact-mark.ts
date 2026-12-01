"use server";

import { revalidatePath } from "next/cache";
import { markAllInboxRead } from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export async function markAllInboxReadAction(
  _state: InboxActionState,
  _formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  try {
    const cleared = await markAllInboxRead(access.tenantId);
    revalidatePath("/panel/inbox");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, null);
    return {
      error: null,
      ok: cleared > 0 ? `${cleared} chat(s) marcados como leídos.` : "No había no leídos.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, null);
    return {
      error: error instanceof Error ? error.message : "No se pudo marcar leídos.",
      ok: null,
      ...data,
    };
  }
}
