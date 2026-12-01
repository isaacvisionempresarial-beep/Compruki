import {
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { requireMetaWaEnv } from "@/server/whatsapp/env";
import { sendWhatsAppText } from "@/server/whatsapp/meta-client";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";

export { sendTestOutboundTemplate } from "@/server/whatsapp-actions-send-dispatch-outbound-template";

export async function sendTestOutboundText(input: {
  tenantId: string;
  phone: string;
  body: string;
}): Promise<{ error: WhatsAppActionState } | { messageId: string; storedBody: string; messageType: string }> {
  const env = requireMetaWaEnv();
  if (!input.body || input.body.length > 4096) {
    return {
      error: {
        ...emptyWhatsAppActionState(),
        error: "Escribe un texto de prueba (1–4096 caracteres). Solo funciona dentro de la ventana 24 h.",
        connection: await readWhatsAppConnection(input.tenantId),
      },
    };
  }
  const messageId = await sendWhatsAppText(env, input.phone, input.body);
  return { messageId, storedBody: input.body, messageType: "text" };
}
