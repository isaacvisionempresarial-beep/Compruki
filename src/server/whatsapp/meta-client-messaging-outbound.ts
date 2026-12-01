import type { MetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError } from "@/server/whatsapp/meta-client-types";
import { metaRequest } from "@/server/whatsapp/meta-client-request";

export { sendWhatsAppTemplate } from "@/server/whatsapp/meta-client-messaging-outbound-template";

export async function sendWhatsAppText(env: MetaWaEnv, toPhoneDigits: string, body: string) {
  const sent = await metaRequest(env, `${env.phoneNumberId}/messages`, "POST", {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: toPhoneDigits,
    type: "text",
    text: { preview_url: false, body },
  });
  const messageId = sent.messages?.[0]?.id;
  if (!messageId) {
    throw new MetaApiError(502, "Meta aceptó el mensaje sin devolver el identificador.");
  }
  return messageId;
}
