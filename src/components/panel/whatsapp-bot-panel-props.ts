import type { TenantFaqEntry } from "@/server/tenant-faq";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";

export type WhatsAppBotPanelProps = {
  settings: WhatsAppBotSettings;
  faq: TenantFaqEntry[];
  faqReady: boolean;
  seedNote?: string | null;
};