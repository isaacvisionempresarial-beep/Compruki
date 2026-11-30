import type { MetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError } from "@/server/whatsapp/meta-client-types";
import { metaRequest } from "@/server/whatsapp/meta-client-request";

export async function verifyMetaPhone(env: MetaWaEnv) {
  const result = await metaRequest(
    env,
    `${env.phoneNumberId}?fields=id,display_phone_number,verified_name,quality_rating`,
    "GET",
  );
  return {
    phoneNumberId: result.id || env.phoneNumberId,
    displayPhoneNumber: result.display_phone_number || "",
    verifiedName: result.verified_name || "",
    qualityRating: result.quality_rating || "",
  };
}

/** Resuelve el WABA real del número (el Messaging Account ID de Meta UI a veces no sirve para subscribed_apps). */
export async function resolveWhatsAppBusinessAccountId(env: MetaWaEnv): Promise<string | null> {
  try {
    const result = await metaRequest(
      env,
      `${env.phoneNumberId}?fields=whatsapp_business_account{id,name}`,
      "GET",
    );
    if (result.whatsapp_business_account?.id) {
      return String(result.whatsapp_business_account.id);
    }
  } catch {
    /* token sin ese field */
  }
  try {
    const listed = await metaRequest(env, "me/whatsapp_business_accounts?fields=id,name&limit=25", "GET");
    const rows = Array.isArray(listed.data) ? listed.data : [];
    const match = rows.find((row) => row.id);
    if (match?.id) return String(match.id);
  } catch {
    /* sin acceso a /me/WABA */
  }
  return env.businessAccountId || null;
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

export async function sendWhatsAppTemplate(
  env: MetaWaEnv,
  input: {
    toPhoneDigits: string;
    templateName: string;
    language: string;
    bodyValues?: string[];
  },
) {
  const parameters = (input.bodyValues ?? [])
    .map((value) => value.trim())
    .filter(Boolean)
    .map((text) => ({ type: "text" as const, text }));

  const sent = await metaRequest(env, `${env.phoneNumberId}/messages`, "POST", {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: input.toPhoneDigits,
    type: "template",
    template: {
      name: input.templateName,
      language: { code: input.language },
      ...(parameters.length
        ? { components: [{ type: "body", parameters }] }
        : {}),
    },
  });
  const messageId = sent.messages?.[0]?.id;
  if (!messageId) {
    throw new MetaApiError(502, "Meta aceptó la plantilla sin devolver el identificador.");
  }
  return messageId;
}