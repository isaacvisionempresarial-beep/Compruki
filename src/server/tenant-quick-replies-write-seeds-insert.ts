import { INBOX_QUICK_REPLIES } from "@/lib/inbox-quick-replies";
import { upsertTenantQuickReply } from "@/server/tenant-quick-replies-write-upsert";
export async function insertQuickReplySeeds(tenantId: string): Promise<number> {
  let added = 0;
  for (const [index, seed] of INBOX_QUICK_REPLIES.entries()) {
    const result = await upsertTenantQuickReply({ tenantId, category: seed.category, label: seed.label, body: seed.text, enabled: true, sortOrder: (index + 1) * 10 });
    if (!result.error) added += 1;
  }
  return added;
}
