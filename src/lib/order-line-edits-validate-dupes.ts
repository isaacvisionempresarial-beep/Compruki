import type { EditableLine } from "@/lib/order-line-edits-types";

export function rejectDuplicateLineVariants(lines: EditableLine[]) {
  const seen = new Set<string>();
  for (const line of lines) {
    const key = `${line.sku}\n${line.variant ?? ""}`;
    if (seen.has(key)) {
      const what = line.sizeKind === "tamano" ? "Ese tamaño" : line.sizeKind === "talla" ? "Esa talla" : "Ese producto";
      return { lines: null, error: `${what} ya está en el pedido. Cambia la cantidad.` };
    }
    seen.add(key);
  }
  return { lines, error: null as string | null };
}
