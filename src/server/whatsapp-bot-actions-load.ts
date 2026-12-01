"use server";

import { listTenantFaq, probeTenantFaqTable } from "@/server/tenant-faq";
import {
  listTenantQuickRepliesAll,
  probeTenantQuickRepliesTable,
} from "@/server/tenant-quick-replies";
import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { requireWaManage } from "@/server/whatsapp-bot-actions-shared";
import { seedWhatsAppBotPanelTables } from "@/server/whatsapp-bot-actions-load-seeds";

export async function loadWhatsAppBotPanelData() {
  const access = await requireWaManage();
  if (!access) {
    return {
      canManage: false,
      faqReady: false,
      quickReady: false,
      settings: null as Awaited<ReturnType<typeof readWhatsAppBotSettings>> | null,
      faq: [] as Awaited<ReturnType<typeof listTenantFaq>>,
      quickReplies: [] as Awaited<ReturnType<typeof listTenantQuickRepliesAll>>,
      seedNote: null as string | null,
    };
  }
  const [faqReady, quickReady] = await Promise.all([
    probeTenantFaqTable(),
    probeTenantQuickRepliesTable(),
  ]);
  const seedNote = await seedWhatsAppBotPanelTables({
    tenantId: access.tenantId,
    faqReady,
    quickReady,
  });
  const [settings, faq, quickReplies] = await Promise.all([
    readWhatsAppBotSettings(access.tenantId),
    listTenantFaq(access.tenantId),
    listTenantQuickRepliesAll(access.tenantId),
  ]);
  return { canManage: true, faqReady, quickReady, settings, faq, quickReplies, seedNote };
}
