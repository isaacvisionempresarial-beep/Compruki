import type { ProductResult } from "@/lib/order-close-types";

/** Ordena tallas (las "Sin ..." al final), fuentes y productos. */
export function sortProductResults(rows: ProductResult[]) {
  for (const row of rows) {
    row.sizes.sort((left, right) => {
      const leftMissing = left.label.startsWith("Sin ");
      const rightMissing = right.label.startsWith("Sin ");
      if (leftMissing !== rightMissing) return leftMissing ? 1 : -1;
      return left.label.localeCompare(right.label, "es");
    });
    row.sources.sort((left, right) => right.number.localeCompare(left.number, "es"));
  }
  return rows.sort((a, b) => a.title.localeCompare(b.title, "es"));
}
