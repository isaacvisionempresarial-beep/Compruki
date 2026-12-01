import type { CatalogProduct, ProductDraft } from "@/lib/catalog-types";
import { catalogFieldChangeNotes } from "@/lib/catalog-validation-change-fields";

export function changeSummary(previous: CatalogProduct | null, next: ProductDraft) {
  if (!previous) return "Alta del producto.";

  const changes: string[] = [];
  if (previous.price !== next.price) changes.push("Cambió el precio de venta.");
  if (previous.cost !== next.cost) changes.push("Cambió el costo.");
  if (previous.shipping !== next.shipping) changes.push("Cambió el envío estimado.");
  if (previous.commissions !== next.commissions) changes.push("Cambiaron las comisiones estimadas.");
  if (previous.published !== next.published) {
    changes.push(next.published ? "Quedó publicado en la tienda." : "Quedó oculto de la tienda.");
  }
  changes.push(...catalogFieldChangeNotes(previous, next));
  return changes.join(" ");
}
