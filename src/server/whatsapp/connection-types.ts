import { metaWaEnvSummary } from "@/server/whatsapp/env";

export type WhatsAppConnectionStatus = "sin_configurar" | "configurada" | "verificada" | "error";

export type WhatsAppConnectionState = {
  id: string | null;
  status: WhatsAppConnectionStatus;
  phoneNumberId: string;
  businessAccountId: string;
  displayPhoneNumber: string;
  verifiedName: string;
  qualityRating: string;
  lastCheckedAt: string | null;
  lastInboundAt: string | null;
  lastError: string;
  detail: string;
  env: ReturnType<typeof metaWaEnvSummary>;
};

export type ConnectionRow = {
  id: string;
  status: string;
  phone_number_id: string | null;
  business_account_id: string | null;
  display_phone_number: string;
  verified_name: string;
  quality_rating: string;
  last_checked_at: string | null;
  last_inbound_at: string | null;
  last_error: string;
  detail: string;
};

export { mapConnectionRow } from "@/server/whatsapp/connection-types-map";
