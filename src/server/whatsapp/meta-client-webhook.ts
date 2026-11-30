import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import { resolveWhatsAppBusinessAccountId } from "@/server/whatsapp/meta-client-messaging";

function appAccessToken(appId: string, appSecret: string) {
  return `${appId}|${appSecret}`;
}

async function resolveMetaAppId(env: MetaWaEnv): Promise<string | null> {
  if (env.appId) return env.appId;
  try {
    const result = await metaRequest(
      env,
      `debug_token?input_token=${encodeURIComponent(env.accessToken)}`,
      "GET",
    );
    const data = result.data;
    if (data && !Array.isArray(data) && data.app_id) return String(data.app_id);
  } catch {
    return null;
  }
  return null;
}

function sameCallback(left: string, right: string) {
  try {
    const a = new URL(left);
    const b = new URL(right);
    const path = (url: URL) => url.pathname.replace(/\/$/, "") || "/";
    return a.origin === b.origin && path(a) === path(b);
  } catch {
    return left === right;
  }
}

/**
 * Hace que Meta entregue eventos de este número a Compruki.
 * El botón "Verificar" solo leía el número; sin subscribed_apps y sin
 * callback, Graph API envía pero Actividad no recibe webhooks.
 * No pisa un callback de app que apunte a otro host (p. ej. ConexionIA):
 * en ese caso solo registra el override de este phone number id.
 */
export async function ensureWhatsAppInbound(env: MetaWaEnv, callbackUrl: string): Promise<string> {
  const notes: string[] = [];
  let callbackReady = false;
  let wabaSubscribed = false;

  const wabaId = (await resolveWhatsAppBusinessAccountId(env)) || env.businessAccountId;
  if (wabaId) {
    try {
      await metaRequest(env, `${wabaId}/subscribed_apps`, "POST");
      wabaSubscribed = true;
    } catch {
      // Meta UI «Suscribir webhooks» + override del número suelen bastar.
    }
  }

  const appId = await resolveMetaAppId(env);
  if (!appId) {
    notes.push("Sin META_WA_APP_ID no registro el callback de la app");
  } else {
    const token = appAccessToken(appId, env.appSecret);
    let currentUrl: string | null = null;
    try {
      const listed = await metaRequest(env, `${appId}/subscriptions`, "GET", undefined, token);
      const rows = Array.isArray(listed.data) ? listed.data : [];
      currentUrl =
        rows.find((row) => row.object === "whatsapp_business_account")?.callback_url?.trim() || "";
    } catch {
      currentUrl = null;
    }

    if (currentUrl === null) {
      notes.push("No pude leer el callback de la app; no lo reemplazo");
    } else if (currentUrl && !sameCallback(currentUrl, callbackUrl)) {
      notes.push("La app ya tiene otro callback; no lo reemplazo");
    } else {
      await metaRequest(
        env,
        `${appId}/subscriptions`,
        "POST",
        new URLSearchParams({
          object: "whatsapp_business_account",
          callback_url: callbackUrl,
          verify_token: env.verifyToken,
          fields: "messages,message_template_status_update",
        }),
        token,
      );
      callbackReady = true;
    }
  }

  try {
    await metaRequest(env, env.phoneNumberId, "POST", {
      webhook_configuration: {
        override_callback_uri: callbackUrl,
        verify_token: env.verifyToken,
      },
    });
    callbackReady = true;
  } catch (error) {
    if (!callbackReady) throw error;
    notes.push("Override del número no quedó; el callback de la app sigue activo");
  }

  if (callbackReady) {
    const parts = ["Webhook de Compruki activo"];
    if (wabaSubscribed) parts.push("app suscrita a la cuenta");
    return `${parts.join("; ")}${notes.length ? `. ${notes.join(". ")}` : ""}.`;
  }

  return (
    "Callback no confirmado por API. Deja «Suscribir webhooks» ON en Meta y prueba un mensaje entrante." +
    (notes.length ? ` ${notes.join(". ")}.` : "")
  );
}