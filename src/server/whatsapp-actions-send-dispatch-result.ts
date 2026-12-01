import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { MetaApiError } from "@/server/whatsapp/meta-client";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";

export async function whatsAppTestSendSuccess(
  tenantId: string,
  phone: string,
  messageId: string,
): Promise<WhatsAppActionState> {
  const [connection, recent] = await Promise.all([
    readWhatsAppConnection(tenantId),
    listRecentWhatsAppMessages(tenantId, 25),
  ]);

  return {
    error: null,
    ok: `Enviado a ${phone} · id ${messageId.slice(0, 18)}…`,
    connection,
    templates: [],
    recent,
  };
}

export async function whatsAppTestSendFailure(
  tenantId: string,
  error: unknown,
): Promise<WhatsAppActionState> {
  const message =
    error instanceof MetaApiError
      ? error.message
      : error instanceof Error
        ? error.message
        : "No se pudo enviar el mensaje.";
  return {
    ...emptyWhatsAppActionState(),
    error: message,
    connection: await readWhatsAppConnection(tenantId),
    recent: await listRecentWhatsAppMessages(tenantId, 25),
  };
}
