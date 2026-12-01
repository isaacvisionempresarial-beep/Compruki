import type { EditableLine } from "@/lib/order-line-edits-types";

export function rejectDuplicateLineVariants(lines: EditableLine[]) {
  const seen = new Set<string>();
  for (const line of lines) {
    const key = `${line.sku}\n${line.variant ?? ""}`;
    if (seen.has(key)) {
      return {
        lines: null,
        error:
          line.sizeKind === "tamano"
            ? "Ese tamaño ya está en el pedido. Cambia la cantidad."
            : line.sizeKind === "talla"
              ? "Esa talla ya está en el pedido. Cambia la cantidad."
              : "Ese producto ya está en el pedido. Cambia la cantidad.",
      };
    }
    seen.add(key);
  }
  return { lines, error: null as string | null };
}
