import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { listWhatsAppTemplates } from "@/server/whatsapp/meta-client";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions-types";

export async function loadManagedTemplates(): Promise<WhatsAppTemplateRow[]> {
  if (!metaWaConfigured()) return [];
  try {
    const env = requireMetaWaEnv();
    if (!env.businessAccountId) return [];
    return await listWhatsAppTemplates(env);
  } catch {
    return [];
  }
}
