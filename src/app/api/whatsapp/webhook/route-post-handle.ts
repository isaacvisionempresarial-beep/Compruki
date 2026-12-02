import { NextResponse } from "next/server";
import { reportWhatsAppWebhookError } from "@/app/api/whatsapp/webhook/route-post-error";
import { readSignedWebhookPayload } from "@/app/api/whatsapp/webhook/route-post-parse";
export async function handleWebhookPost(request: Request) {
  try {
    const parsed = await readSignedWebhookPayload(request);
    if ("response" in parsed) return parsed.response;
    const { processWhatsAppWebhook } = await import("@/server/whatsapp/webhook");
    const result = await processWhatsAppWebhook(parsed.payload as Parameters<typeof processWhatsAppWebhook>[0]);
    return NextResponse.json({ ok: true, ...result }, { status: 200 });
  } catch (error) { return reportWhatsAppWebhookError(error); }
}
