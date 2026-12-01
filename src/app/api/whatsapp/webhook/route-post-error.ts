import { NextResponse } from "next/server";

export async function reportWhatsAppWebhookError(error: unknown) {
  const message = error instanceof Error ? error.message : "error_webhook";
  console.error("[whatsapp/webhook]", message);
  try {
    const { getPilotTenantId } = await import("@/server/tenant");
    const { upsertWhatsAppConnection } = await import("@/server/whatsapp/connection");
    const tenantId = await getPilotTenantId();
    await upsertWhatsAppConnection(tenantId, {
      status: "error",
      touchChecked: true,
      lastError: message.slice(0, 400),
      detail: "El webhook de Meta llegó, pero Compruki no pudo guardarlo. ¿Corriste la migración 018?",
    });
  } catch {
    /* no bloquear respuesta a Meta */
  }
  // Meta reintenta si no es 2xx; devolvemos 200 para no ciclar en errores de guardado.
  return NextResponse.json({ ok: true, accepted: true, deferred: true }, { status: 200 });
}
