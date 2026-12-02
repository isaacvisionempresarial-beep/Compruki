import { metaWaConfigured } from "@/server/whatsapp/env";
import { readWhatsAppConnection } from "@/server/whatsapp/connection-read";
import { upsertWhatsAppConnection } from "@/server/whatsapp/connection-write-upsert";
export { upsertWhatsAppConnection };
export async function ensureWhatsAppConnectionRow(tenantId: string) {
  if (!metaWaConfigured()) return;
  const current = await readWhatsAppConnection(tenantId);
  if (current.id && current.status !== "sin_configurar") return;
  await upsertWhatsAppConnection(tenantId, { status: "configurada", detail: "Credenciales detectadas en Railway. Verifica el número desde el panel." });
}
