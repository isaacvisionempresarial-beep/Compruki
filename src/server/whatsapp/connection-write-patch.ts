import type { WhatsAppConnectionStatus } from "@/server/whatsapp/connection-types";

export type WhatsAppConnectionPatch = {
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
};
