import type { MetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError } from "@/server/whatsapp/meta-client-types";
import { metaRequest } from "@/server/whatsapp/meta-client-request";

export { resolveWhatsAppBusinessAccountId } from "@/server/whatsapp/meta-client-messaging-waba";
export { sendWhatsAppText, sendWhatsAppTemplate } from "@/server/whatsapp/meta-client-messaging-outbound";

export async function verifyMetaPhone(env: MetaWaEnv) {
  const fields = "id,display_phone_number,verified_name,quality_rating";
  const result = await metaRequest(env, `${env.phoneNumberId}?fields=${fields}`, "GET");
  return {
    phoneNumberId: result.id || env.phoneNumberId, displayPhoneNumber: result.display_phone_number || "",
    verifiedName: result.verified_name || "", qualityRating: result.quality_rating || "",
  };
}

/** Doble check azul; con `typing` también muestra «escribiendo…» (~25 s). */
export async function markWhatsAppInboundRead(
  env: MetaWaEnv,
  waMessageId: string,
  opts?: { typing?: boolean },
) {
  const messageId = waMessageId.trim();
  if (!messageId) throw new MetaApiError(422, "Falta el message_id entrante.");
  await metaRequest(env, `${env.phoneNumberId}/messages`, "POST", {
    messaging_product: "whatsapp",
    status: "read",
    message_id: messageId,
    ...(opts?.typing ? { typing_indicator: { type: "text" } } : {}),
  });
}