import type { FaqCategory, TenantFaqEntry } from "@/server/tenant-faq-types-core";
import { FAQ_CATEGORIES } from "@/server/tenant-faq-types-core";

export function mapFaqRow(row: Record<string, unknown>): TenantFaqEntry {
  const categoryRaw = String(row.category ?? "general");
  const category = FAQ_CATEGORIES.has(categoryRaw as FaqCategory)
    ? (categoryRaw as FaqCategory)
    : "general";
  return {
    id: String(row.id),
    category,
    question: String(row.question ?? ""),
    answer: String(row.answer ?? ""),
    keywords: String(row.keywords ?? ""),
    enabled: row.enabled !== false,
    sortOrder: Number(row.sort_order ?? 100),
    updatedAt: String(row.updated_at ?? ""),
  };
}

export function missingFaqTable(message: string) {
  return /tenant_faq_entries|schema cache|does not exist/i.test(message);
}

export function foldFaqText(raw: string) {
  return raw
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}
