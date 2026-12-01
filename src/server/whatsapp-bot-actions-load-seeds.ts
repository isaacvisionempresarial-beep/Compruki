import { ensureDropiFaqSeeds } from "@/server/tenant-faq";
import { ensureQuickReplySeeds } from "@/server/tenant-quick-replies";

export async function seedWhatsAppBotPanelTables(input: {
  tenantId: string;
  faqReady: boolean;
  quickReady: boolean;
}): Promise<string | null> {
  let seedNote: string | null = null;
  if (input.faqReady) {
    const seeded = await ensureDropiFaqSeeds(input.tenantId).catch((err: unknown) => ({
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
  if (input.quickReady) {
    await ensureQuickReplySeeds(input.tenantId).catch(() => 0);
  }
  return seedNote;
}
