import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";

/** Override del callback solo para este número. Devuelve si el callback quedó listo (el de la app o el del número). */
export async function applyNumberCallbackOverride(env: MetaWaEnv, callbackUrl: string, appCallbackReady: boolean, notes: string[]): Promise<boolean> {
  try {
    await metaRequest(env, env.phoneNumberId, "POST", { webhook_configuration: { override_callback_uri: callbackUrl, verify_token: env.verifyToken } });
    return true;
  } catch (error) {
    if (!appCallbackReady) throw error;
    notes.push("Override del número no quedó; el callback de la app sigue activo");
    return appCallbackReady;
  }
}
