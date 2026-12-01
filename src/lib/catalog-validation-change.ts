import type { CatalogProduct, ProductDraft, SizeKind } from "@/lib/catalog-types";

function sameList(left: string[], right: string[]) {
  return left.length === right.length && left.every((name, index) => name === right[index]);
}

function joinNames(names: string[]) {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`;
}

function sizeListSummary(kind: SizeKind | "", names: string[]) {
  if (names.length === 0) return "Quitó las tallas o tamaños.";
  const label = kind === "tamano" ? "los tamaños" : "las tallas";
  return `Quedaron ${label} ${joinNames(names)}.`;
}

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
  if (previous.sku !== next.sku.trim().toUpperCase()) {
    changes.push(`Cambió el SKU de ${previous.sku} a ${next.sku.trim().toUpperCase()}.`);
  }
  if (previous.externalRef.trim() !== next.externalRef.trim()) {
    changes.push(next.externalRef.trim() ? "Cambió la referencia del proveedor." : "Quitó la referencia del proveedor.");
  }
  if (previous.available !== next.available) {
    changes.push(next.available ? "Volvió a estar disponible." : "Quedó marcado como no disponible.");
  }
  const previousCategory = previous.category.trim();
  const nextCategory = next.category.trim();
  if (previousCategory !== nextCategory) {
    changes.push(nextCategory ? `Quedó en la categoría ${nextCategory}.` : "Quedó sin categoría.");
  }
  if (!sameList(previous.variants, next.variants) || (next.variants.length > 0 && previous.sizeKind !== next.sizeKind)) {
    changes.push(sizeListSummary(next.sizeKind, next.variants));
  }
  if (previous.title.trim() !== next.title.trim()) {
    changes.push(next.title.trim() ? "Cambió el título." : "Quitó el título.");
  }
  if (previous.description.trim() !== next.description.trim()) {
    changes.push(next.description.trim() ? "Actualizó la descripción." : "Quitó la descripción.");
  }
  if (previous.highlights.trim() !== next.highlights.trim()) {
    changes.push(next.highlights.trim() ? "Actualizó las características y beneficios." : "Quitó las características y beneficios.");
  }
  if (previous.answers.trim() !== next.answers.trim()) {
    changes.push(next.answers.trim() ? "Actualizó las respuestas para el comprador." : "Quitó las respuestas para el comprador.");
  }
  return changes.join(" ");
}