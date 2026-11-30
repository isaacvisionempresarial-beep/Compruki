import { createAdminSupabase } from "@/lib/supabase/admin";
import { metaWaConfigured, readMetaWaEnv } from "@/server/whatsapp/env";
import { readWhatsAppConnection } from "@/server/whatsapp/connection-read";
import type { WhatsAppConnectionStatus } from "@/server/whatsapp/connection-types";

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
  const env = readMetaWaEnv();
  const payload = {
    tenant_id: tenantId,
    provider: "meta_cloud",
    status: patch.status,
    phone_number_id: patch.phoneNumberId ?? env.phoneNumberId ?? null,
    business_account_id: patch.businessAccountId ?? env.businessAccountId ?? null,
    display_phone_number: patch.displayPhoneNumber ?? "",
    verified_name: patch.verifiedName ?? "",
    quality_rating: patch.qualityRating ?? "",
    last_error: patch.lastError ?? "",
    detail: patch.detail ?? "",
    updated_at: new Date().toISOString(),
    ...(patch.touchChecked ? { last_checked_at: new Date().toISOString() } : {}),
    ...(patch.touchInbound ? { last_inbound_at: new Date().toISOString() } : {}),
  };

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