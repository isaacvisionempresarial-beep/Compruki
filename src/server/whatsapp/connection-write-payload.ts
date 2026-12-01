import { readMetaWaEnv } from "@/server/whatsapp/env";
import type { WhatsAppConnectionStatus } from "@/server/whatsapp/connection-types";

export function buildWhatsAppConnectionPayload(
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
  const env = readMetaWaEnv();
  return {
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
}
