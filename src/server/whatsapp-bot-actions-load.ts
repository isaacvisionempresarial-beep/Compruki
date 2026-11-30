"use server";

import {
  ensureDropiFaqSeeds,
  listTenantFaq,
  probeTenantFaqTable,
} from "@/server/tenant-faq";
import {
  ensureQuickReplySeeds,
  listTenantQuickRepliesAll,
  probeTenantQuickRepliesTable,
} from "@/server/tenant-quick-replies";
import { readWhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { requireWaManage } from "@/server/whatsapp-bot-actions-shared";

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
  let seedNote: string | null = null;
  if (faqReady) {
    const seeded = await ensureDropiFaqSeeds(access.tenantId).catch((err: unknown) => ({
      added: 0,
      total: 0,
      error: err instanceof Error ? err.message : "No se pudieron cargar FAQ Dropi.",
    }));
    if (seeded.added > 0) {
      seedNote = `Se agregaron ${seeded.added} FAQ Dropi (total ${seeded.total}).`;
    } else if (seeded.error) {
      seedNote = seeded.error;
    }
  }
  if (quickReady) {
    await ensureQuickReplySeeds(access.tenantId).catch(() => 0);
  }
  const [settings, faq, quickReplies] = await Promise.all([
    readWhatsAppBotSettings(access.tenantId),
    listTenantFaq(access.tenantId),
    listTenantQuickRepliesAll(access.tenantId),
  ]);
  return { canManage: true, faqReady, quickReady, settings, faq, quickReplies, seedNote };
}