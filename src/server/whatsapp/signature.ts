import { createHmac, timingSafeEqual } from "node:crypto";
import { requireMetaWaEnv } from "@/server/whatsapp/env";
/** Firma Meta `X-Hub-Signature-256` sobre los bytes crudos del body (como ConexionIA: `rawBody`, no un JSON reordenado). */
export function verifyMetaSignature(appSecret: string, signatureHeader: string | null, rawBody: Uint8Array) {
  const signature = signatureHeader?.split(",")[0]?.trim() ?? ""; if (!signature.startsWith("sha256=")) return false;
  const provided = Buffer.from(signature.slice("sha256=".length), "hex"), expected = createHmac("sha256", appSecret).update(rawBody).digest();
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}
/** Respuesta al GET de verificación. No toca base de datos. */
export function verifyWebhookChallenge(query: URLSearchParams): string | null {
  const mode = (query.get("hub.mode") || "").trim(), token = (query.get("hub.verify_token") || "").trim(), challenge = query.get("hub.challenge") || "";
  return mode !== "subscribe" || !challenge || token.length < 8 || token !== requireMetaWaEnv().verifyToken ? null : challenge;
}
