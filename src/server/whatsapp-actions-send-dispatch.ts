import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { MetaApiError } from "@/server/whatsapp/meta-client";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";
import {
  persistTestOutbound,
  sendTestOutbound,
} from "@/server/whatsapp-actions-send-dispatch-outbound";

export async function dispatchWhatsAppTestSend(
  tenantId: string,
  actorName: string,
  phone: string,
  mode: string,
  body: string,
  templateName: string,
  language: string,
  templateValues: string[],
): Promise<WhatsAppActionState> {
  try {
    const sent = await sendTestOutbound({
      tenantId,
      actorName,
      phone,
      mode,
      body,
      templateName,
      language,
      templateValues,
    });
    if ("error" in sent) return sent.error;

    await persistTestOutbound({
      tenantId,
      actorName,
      phone,
      messageId: sent.messageId,
      storedBody: sent.storedBody,
      messageType: sent.messageType,
    });

    const [connection, recent] = await Promise.all([
      readWhatsAppConnection(tenantId),
      listRecentWhatsAppMessages(tenantId, 25),
    ]);

    return {
      error: null,
      ok: `Enviado a ${phone} · id ${sent.messageId.slice(0, 18)}…`,
      connection,
      templates: [],
      recent,
    };
  } catch (error) {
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
}
