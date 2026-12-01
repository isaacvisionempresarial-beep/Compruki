import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";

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