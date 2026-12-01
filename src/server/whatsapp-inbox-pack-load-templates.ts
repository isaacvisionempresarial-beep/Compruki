"use server";

import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { listWhatsAppTemplates } from "@/server/whatsapp/meta-client";
import { approvedTemplateOptions } from "@/server/whatsapp-inbox-pack-load-templates-map";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-pack-types";

export function templateLanguageRank(language: string) {
  const lang = language.toLowerCase();
  return lang === "es" || lang === "es_co" ? 0 : lang.startsWith("es") ? 1 : 2;
}

export async function loadApprovedTemplates(): Promise<InboxTemplateOption[]> {
  if (!metaWaConfigured()) return [];
  try {
    const env = requireMetaWaEnv();
    if (!env.businessAccountId) return [];
    const rows = await listWhatsAppTemplates(env);
    return approvedTemplateOptions(rows)
      .sort((a, b) => templateLanguageRank(a.language) - templateLanguageRank(b.language)
        || Number(a.name === "hello_world") - Number(b.name === "hello_world") || a.name.localeCompare(b.name))
      .slice(0, 40);
  } catch { return []; }
}
