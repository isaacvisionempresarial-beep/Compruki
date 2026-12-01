import { NextResponse } from "next/server";
import { verifyWebhookGet } from "@/app/api/whatsapp/webhook/route-get";
import { reportWhatsAppWebhookError } from "@/app/api/whatsapp/webhook/route-post-error";
import { readSignedWebhookPayload } from "@/app/api/whatsapp/webhook/route-post-parse";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Verificación del webhook (Meta → Compruki). */
export const GET = verifyWebhookGet;

/** Eventos entrantes (mensajes y estados de entrega). */
export async function POST(request: Request) {
  try {
    const parsed = await readSignedWebhookPayload(request);
    if ("response" in parsed) return parsed.response;

    const { processWhatsAppWebhook } = await import("@/server/whatsapp/webhook");
    const result = await processWhatsAppWebhook(parsed.payload as Parameters<typeof processWhatsAppWebhook>[0]);
    return NextResponse.json({ ok: true, ...result }, { status: 200 });
  } catch (error) { return reportWhatsAppWebhookError(error); }
}
