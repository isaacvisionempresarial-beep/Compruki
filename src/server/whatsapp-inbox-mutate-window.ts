import { CUSTOMER_WINDOW_MS } from "@/server/whatsapp-inbox-core";
import { listInboxMessages } from "@/server/whatsapp-inbox-read";
import { resolveBusinessPhoneLabel } from "@/server/whatsapp/connection";

/** Texto libre solo tras un entrante del contacto en las últimas 24 h. */
export async function assertCustomerServiceWindow(tenantId: string, conversationId: string) {
  const messages = await listInboxMessages(tenantId, conversationId, 80);
  const lastInbound = [...messages].reverse().find((msg) => msg.direction === "inbound");
  if (!lastInbound) {
    const phoneLabel = await resolveBusinessPhoneLabel(tenantId);
    const helloHint = phoneLabel
      ? `o pídele un «hola» al ${phoneLabel}`
      : "o pídele un «hola» a tu WhatsApp Business";
    throw new Error(
      `Este contacto aún no te escribió al WhatsApp de la tienda. Meta bloquea el texto libre: usa una plantilla aprobada (abajo) ${helloHint}.`,
    );
  }
  const age = Date.now() - new Date(lastInbound.createdAt).getTime();
  if (Number.isFinite(age) && age > CUSTOMER_WINDOW_MS) {
    throw new Error(
      "Pasaron más de 24 h desde su último mensaje. Usa una plantilla Meta para volver a contactarla.",
    );
  }
}
