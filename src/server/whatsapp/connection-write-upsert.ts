import { createAdminSupabase } from "@/lib/supabase/admin";
import type { WhatsAppConnectionStatus } from "@/server/whatsapp/connection-types";
import { buildWhatsAppConnectionPayload } from "@/server/whatsapp/connection-write-payload";
export async function upsertWhatsAppConnection(tenantId: string, patch: {
  status: WhatsAppConnectionStatus; phoneNumberId?: string; businessAccountId?: string; displayPhoneNumber?: string; verifiedName?: string;
  qualityRating?: string; lastError?: string; detail?: string; touchChecked?: boolean; touchInbound?: boolean;
}) {
  const { error } = await createAdminSupabase().from("whatsapp_connections").upsert(buildWhatsAppConnectionPayload(tenantId, patch), { onConflict: "tenant_id,provider" });
  if (error) throw new Error(error.message);
}
