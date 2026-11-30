export { normalizeProductQuestionKey } from "@/lib/product-question-key";

export type ProductQuestionStatus = "open" | "answered" | "dismissed";

export type ProductQuestionRow = {
  id: string;
  productSku: string;
  question: string;
  autoReply: string;
  status: ProductQuestionStatus;
  answeredLine: string;
  resolvedBy: string;
  resolvedAt: string | null;
  createdAt: string;
};

export function missingProductQuestionsTable(message: string) {
  return (
    message.includes("schema cache") ||
    message.includes("does not exist") ||
    message.includes("product_questions")
  );
}

export function mapProductQuestionRow(row: Record<string, unknown>): ProductQuestionRow {
  const statusRaw = String(row.status ?? "open");
  const status: ProductQuestionStatus =
    statusRaw === "answered" || statusRaw === "dismissed" ? statusRaw : "open";
  return {
    id: String(row.id),
    productSku: String(row.product_sku ?? ""),
    question: String(row.question ?? ""),
    autoReply: typeof row.auto_reply === "string" ? row.auto_reply : "",
    status,
    answeredLine: typeof row.answered_line === "string" ? row.answered_line : "",
    resolvedBy: typeof row.resolved_by === "string" ? row.resolved_by : "",
    resolvedAt: row.resolved_at ? String(row.resolved_at) : null,
    createdAt: String(row.created_at ?? ""),
  };
}

export const PRODUCT_QUESTION_SELECT =
  "id, product_sku, question, auto_reply, status, answered_line, resolved_by, resolved_at, created_at";