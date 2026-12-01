import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";

export type WhatsAppBotPanelChromeProps = {
  settings: WhatsAppBotSettings;
  faqReady: boolean;
  error: string | null;
  flash: string | null;
};