"use server";
import { listTenantFaq, probeTenantFaqTable } from "@/server/tenant-faq";
import { listTenantQuickRepliesAll, probeTenantQuickRepliesTable } from "@/server/tenant-quick-replies";
import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { requireWaManage } from "@/server/whatsapp-bot-actions-shared";
import { deniedWhatsAppBotPanelData } from "@/server/whatsapp-bot-actions-load-denied";
import { seedWhatsAppBotPanelTables } from "@/server/whatsapp-bot-actions-load-seeds";
export async function loadWhatsAppBotPanelData() {
  const access = await requireWaManage();
  if (!access) return deniedWhatsAppBotPanelData();
  const [faqReady, quickReady] = await Promise.all([probeTenantFaqTable(), probeTenantQuickRepliesTable()]); const seedNote = await seedWhatsAppBotPanelTables({ tenantId: access.tenantId, faqReady, quickReady });
  const [settings, faq, quickReplies] = await Promise.all([readWhatsAppBotSettings(access.tenantId), listTenantFaq(access.tenantId), listTenantQuickRepliesAll(access.tenantId)]);
  return { canManage: true, faqReady, quickReady, settings, faq, quickReplies, seedNote };
}
