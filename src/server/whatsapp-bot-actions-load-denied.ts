import type { listTenantFaq } from "@/server/tenant-faq";
import type { listTenantQuickRepliesAll } from "@/server/tenant-quick-replies";
import type { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
export function deniedWhatsAppBotPanelData() {
  return {
    canManage: false, faqReady: false, quickReady: false, settings: null as Awaited<ReturnType<typeof readWhatsAppBotSettings>> | null,
    faq: [] as Awaited<ReturnType<typeof listTenantFaq>>, quickReplies: [] as Awaited<ReturnType<typeof listTenantQuickRepliesAll>>, seedNote: null as string | null,
  };
}
