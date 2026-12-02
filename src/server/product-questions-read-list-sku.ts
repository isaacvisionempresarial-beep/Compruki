import type { ProductQuestionRow } from "@/server/product-questions-types";
import { queryOpenProductQuestionRows } from "@/server/product-questions-read-list-sku-query";
export { listOpenProductQuestionCountBySku } from "@/server/product-questions-read-list-sku-count";
export async function listOpenProductQuestionsForSku(sku: string, limit = 12): Promise<ProductQuestionRow[]> {
  const normalized = sku.trim().toUpperCase();
  if (!normalized) return [];
  try { return await queryOpenProductQuestionRows(normalized, limit); } catch { return []; }
}
