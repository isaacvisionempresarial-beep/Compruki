"use server";

import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { listWhatsAppTemplates } from "@/server/whatsapp/meta-client";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-pack-types";

export function templateLanguageRank(language: string) {
  const lang = language.toLowerCase();
  if (lang === "es" || lang === "es_co") return 0;
  if (lang.startsWith("es")) return 1;
  return 2;
}

export async function loadApprovedTemplates(): Promise<InboxTemplateOption[]> {
  if (!metaWaConfigured()) return [];
  try {
    const env = requireMetaWaEnv();
    if (!env.businessAccountId) return [];
    const rows = await listWhatsAppTemplates(env);
    return rows
      .filter((row) => row.name && row.language)
      .filter((row) => {
        const status = String(row.status || "").toUpperCase();
        return !status || status === "APPROVED";
      })
      .map((row) => ({
        name: String(row.name),
        language: String(row.language),
        status: String(row.status || "APPROVED"),
        category: String(row.category || ""),
        body: String(row.body || ""),
      }))
      .sort((a, b) => {
        const lang = templateLanguageRank(a.language) - templateLanguageRank(b.language);
        if (lang !== 0) return lang;
        if (a.name === "hello_world" && b.name !== "hello_world") return 1;
        if (b.name === "hello_world" && a.name !== "hello_world") return -1;
        return a.name.localeCompare(b.name);
      })
      .slice(0, 40);
  } catch {
    return [];
  }
}