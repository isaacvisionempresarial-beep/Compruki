import type { CatalogProduct, ProductDraft } from "@/lib/catalog-types"; import { sameList, sizeListSummary } from "@/lib/catalog-validation-change-fields-size"; import { textFieldChangeNotes } from "@/lib/catalog-validation-change-fields-text"; export function catalogFieldChangeNotes(previous: CatalogProduct, next: ProductDraft) { const changes: string[] = []; if (previous.sku !== next.sku.trim().toUpperCase()) changes.push(`Cambió el SKU de ${previous.sku} a ${next.sku.trim().toUpperCase()}.`); if (previous.externalRef.trim() !== next.externalRef.trim()) changes.push(next.externalRef.trim() ? "Cambió la referencia del proveedor." : "Quitó la referencia del proveedor.");
  if ((previous.warehouseCity ?? "").trim() !== next.warehouseCity.trim()) {
    changes.push(next.warehouseCity.trim() ? "Cambió la ciudad de bodega." : "Quitó la ciudad de bodega.");
  }
  if ((previous.supplierContact ?? "").trim() !== next.supplierContact.trim()) {
    changes.push(next.supplierContact.trim() ? "Cambió el contacto del proveedor." : "Quitó el contacto del proveedor.");
  }
  if ((previous.stock ?? 0) !== next.stock) changes.push(`Stock quedó en ${next.stock}.`);
  if (previous.available !== next.available) changes.push(next.available ? "Volvió a estar disponible." : "Quedó marcado como no disponible."); const nextCategory = next.category.trim(); if (previous.category.trim() !== nextCategory) changes.push(nextCategory ? `Quedó en la categoría ${nextCategory}.` : "Quedó sin categoría."); if (!sameList(previous.variants, next.variants) || (next.variants.length > 0 && previous.sizeKind !== next.sizeKind)) changes.push(sizeListSummary(next.sizeKind, next.variants)); changes.push(...textFieldChangeNotes(previous, next)); return changes; }
