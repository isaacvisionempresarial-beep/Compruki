import { createAdminSupabase } from "@/lib/supabase/admin";
import { metaWaConfigured } from "@/server/whatsapp/env";
import { readWhatsAppConnection } from "@/server/whatsapp/connection-read";
import type { WhatsAppConnectionStatus } from "@/server/whatsapp/connection-types";
import { buildWhatsAppConnectionPayload } from "@/server/whatsapp/connection-write-payload";

export async function upsertWhatsAppConnection(
  tenantId: string,
  patch: {
    status: WhatsAppConnectionStatus;
    phoneNumberId?: string;
    businessAccountId?: string;
    displayPhoneNumber?: string;
    verifiedName?: string;
    qualityRating?: string;
    lastError?: string;
    detail?: string;
    touchChecked?: boolean;
    touchInbound?: boolean;
  },
) {
  const supabase = createAdminSupabase();
  const payload = buildWhatsAppConnectionPayload(tenantId, patch);
  const { error } = await supabase.from("whatsapp_connections").upsert(payload, {
    onConflict: "tenant_id,provider",
  });
  if (error) throw new Error(error.message);
}

export async function ensureWhatsAppConnectionRow(tenantId: string) {
  if (!metaWaConfigured()) return;
  const current = await readWhatsAppConnection(tenantId);
  if (current.id && current.status !== "sin_configurar") return;
  await upsertWhatsAppConnection(tenantId, {
    status: "configurada",
    detail: "Credenciales detectadas en Railway. Verifica el número desde el panel.",
  });
}
