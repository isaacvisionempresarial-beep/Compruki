import {
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";

export const CATEGORIES = new Set<QuickReplyCategory>([
  "saludo",
  "catalogo",
  "pedido",
  "espera",
  "cierre",
  "general",
]);

export function missingTable(message: string) {
  return /tenant_quick_replies|schema cache|does not exist/i.test(message);
}

export function mapRow(row: Record<string, unknown>): InboxQuickReply {
  const categoryRaw = String(row.category ?? "general");
  const category = CATEGORIES.has(categoryRaw as QuickReplyCategory)
    ? (categoryRaw as QuickReplyCategory)
    : "general";
  return {
    id: String(row.id),
    category,
    label: String(row.label ?? ""),
    text: String(row.body ?? ""),
  };
}
