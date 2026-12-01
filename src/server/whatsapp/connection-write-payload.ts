import { readMetaWaEnv } from "@/server/whatsapp/env";
import type { WhatsAppConnectionPatch } from "@/server/whatsapp/connection-write-patch";

export function buildWhatsAppConnectionPayload(tenantId: string, patch: WhatsAppConnectionPatch) {
  const env = readMetaWaEnv(), now = new Date().toISOString();
  return {
    tenant_id: tenantId, provider: "meta_cloud", status: patch.status,
    phone_number_id: patch.phoneNumberId ?? env.phoneNumberId ?? null,
    business_account_id: patch.businessAccountId ?? env.businessAccountId ?? null,
    display_phone_number: patch.displayPhoneNumber ?? "", verified_name: patch.verifiedName ?? "",
    quality_rating: patch.qualityRating ?? "", last_error: patch.lastError ?? "", detail: patch.detail ?? "", updated_at: now,
    ...(patch.touchChecked ? { last_checked_at: now } : {}),
    ...(patch.touchInbound ? { last_inbound_at: now } : {}),
  };
}
