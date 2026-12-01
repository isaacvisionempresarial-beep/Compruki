import { NextResponse } from "next/server";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { verifyMetaSignature, verifyWebhookChallenge } from "@/server/whatsapp/signature";
import { reportWhatsAppWebhookError } from "@/app/api/whatsapp/webhook/route-post-error";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function plain(body: string, status: number) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Length": String(Buffer.byteLength(body)),
    },
  });
}

/**
 * Verificación del webhook (Meta → Compruki).
 * Tiene que responder el challenge sin importar Supabase: si este GET se
 * cuelga, el edge devuelve 504 y Meta no guarda el callback.
 */
export async function GET(request: Request) {
  try {
    if (!metaWaConfigured()) {
      return plain("WhatsApp no configurado", 503);
    }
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
    if (!metaWaConfigured()) {
      return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
    }
    const env = requireMetaWaEnv();
    const rawBody = new Uint8Array(await request.arrayBuffer());
    const signature = request.headers.get("x-hub-signature-256");
    if (!verifyMetaSignature(env.appSecret, signature, rawBody)) {
      return NextResponse.json({ ok: false, error: "invalid_signature" }, { status: 401 });
    }

    let payload: unknown;
    try {
      payload = JSON.parse(new TextDecoder().decode(rawBody));
    } catch {
      return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
    }

    const { processWhatsAppWebhook } = await import("@/server/whatsapp/webhook");
    const result = await processWhatsAppWebhook(payload as Parameters<typeof processWhatsAppWebhook>[0]);
    return NextResponse.json({ ok: true, ...result }, { status: 200 });
  } catch (error) {
    return reportWhatsAppWebhookError(error);
  }
}
