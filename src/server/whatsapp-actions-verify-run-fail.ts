import {
  readWhatsAppConnection,
  upsertWhatsAppConnection,
} from "@/server/whatsapp/connection";
import type { WhatsAppActionState } from "@/server/whatsapp-actions-types";

export async function failWhatsAppVerifyGraph(
  tenantId: string,
  message: string,
): Promise<WhatsAppActionState> {
  await upsertWhatsAppConnection(tenantId, {
    status: "error",
    touchChecked: true,
    lastError: message,
    detail: "Falló la verificación con Graph API.",
  }).catch(() => undefined);
  const connection = await readWhatsAppConnection(tenantId);
  return { error: message, ok: null, connection, templates: [], recent: [] };
}
