import { sizeChoiceLabel } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import type { SizeGuide } from "@/lib/order-size";
import type { CloseOrder } from "@/lib/order-close-types";

export const CLOSE_CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

export function sizeBucketLabel(
  line: CloseOrder["lines"][number],
  guide: SizeGuide | undefined,
): string {
  const chosen = (line.variant ?? "").trim();
  if (chosen) {
    return sizeChoiceLabel(line.sizeKind ?? guide?.sizeKind ?? undefined, chosen);
  }
  if (guide?.sizeKind && guide.variants.length > 0) {
    return guide.sizeKind === "tamano" ? "Sin tamaño anotado" : "Sin talla anotada";
  }
  return "";
}
