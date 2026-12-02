import type { EditableLine, LineEdit, SizeCatalog } from "@/lib/order-line-edits-types";
import { applyLineDraft } from "@/lib/order-line-edits-validate-apply";
import { rejectDuplicateLineVariants } from "@/lib/order-line-edits-validate-dupes";
export function applyLineDrafts(current: EditableLine[], drafts: LineEdit[], findProduct: (sku: string) => SizeCatalog | null) {
  const used = new Set<number>();
  const lines: EditableLine[] = [];
  for (const draft of drafts) {
    const result = applyLineDraft(current, draft, used, findProduct);
    if (!result.line) return { lines: null, error: result.error };
    lines.push(result.line);
  }
  return rejectDuplicateLineVariants(lines);
}
