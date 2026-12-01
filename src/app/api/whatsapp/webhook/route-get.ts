import { metaWaConfigured } from "@/server/whatsapp/env";
import { verifyWebhookChallenge } from "@/server/whatsapp/signature";
import { plain } from "@/app/api/whatsapp/webhook/route-plain";

/** Verificación del webhook (Meta → Compruki). Responde el challenge sin Supabase: si este GET se cuelga, el edge da 504 y Meta no guarda el callback. */
export async function verifyWebhookGet(request: Request) {
  try {
    if (!metaWaConfigured()) return plain("WhatsApp no configurado", 503);

    const challenge = verifyWebhookChallenge(new URL(request.url).searchParams);
    if (!challenge) return plain("Forbidden", 403);
    return plain(challenge, 200);
  } catch { return plain("Forbidden", 403); }
}
