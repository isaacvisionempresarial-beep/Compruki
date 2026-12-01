import { NextResponse } from "next/server";
import { metaWaConfigured } from "@/server/whatsapp/env";
import { verifyWebhookChallenge } from "@/server/whatsapp/signature";
import { reportWhatsAppWebhookError } from "@/app/api/whatsapp/webhook/route-post-error";
import { readSignedWebhookPayload } from "@/app/api/whatsapp/webhook/route-post-parse";
import { plain } from "@/app/api/whatsapp/webhook/route-plain";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Verificación del webhook (Meta → Compruki).
 * Tiene que responder el challenge sin importar Supabase: si este GET se
 * cuelga, el edge devuelve 504 y Meta no guarda el callback.
 */
export async function GET(request: Request) {
  try {
    if (!metaWaConfigured()) return plain("WhatsApp no configurado", 503);

    const challenge = verifyWebhookChallenge(new URL(request.url).searchParams);
    if (!challenge) return plain("Forbidden", 403);
    return plain(challenge, 200);
  } catch {
    return plain("Forbidden", 403);
  }
}

/** Eventos entrantes (mensajes y estados de entrega). */
export async function POST(request: Request) {
  try {
    const parsed = await readSignedWebhookPayload(request);
    if ("response" in parsed) return parsed.response;

    const { processWhatsAppWebhook } = await import("@/server/whatsapp/webhook");
    const result = await processWhatsAppWebhook(parsed.payload as Parameters<typeof processWhatsAppWebhook>[0]);
    return NextResponse.json({ ok: true, ...result }, { status: 200 });
  } catch (error) {
    return reportWhatsAppWebhookError(error);
  }
}
