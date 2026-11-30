import type { CatalogProduct, ProductDraft, SizeKind } from "@/lib/catalog-types";
import { validSizeName } from "@/lib/catalog-sizes";

export function validateProduct(draft: ProductDraft, products: CatalogProduct[]) {
  const title = draft.title.trim();
  const sku = draft.sku.trim().toUpperCase();
  const externalRef = draft.externalRef.trim();

  if (!title) return "Escribe el nombre del producto.";
  if (title.length > 120) return "El nombre no puede pasar de 120 caracteres.";
  if (draft.description.trim().length > 2000) return "La descripción es demasiado larga.";
  if (draft.highlights.trim().length > 2000) return "Las características y beneficios son demasiado largos.";
  if (draft.answers.trim().length > 2000) return "Las respuestas para el comprador son demasiado largas.";
  if (!sku) return "Escribe el SKU interno.";
  if (!/^[A-Z0-9-]{3,32}$/.test(sku)) {
    return "El SKU usa letras, números y guiones, entre 3 y 32 caracteres.";
  }
  if (products.some((product) => product.sku === sku && product.id !== draft.id)) {
    return "Ese SKU ya está en el catálogo.";
  }
  if (externalRef.length > 40) return "La referencia del proveedor es demasiado larga.";
  const category = draft.category.trim();
  if (category.length > 40) return "La categoría no puede pasar de 40 caracteres.";
  if (category && !/^[\p{L}\p{N}]+(?: [\p{L}\p{N}]+)*$/u.test(category)) {
    return "La categoría usa letras y números. Puedes separar palabras con un espacio.";
  }
  if (draft.variants.length > 12) return "Puedes anotar hasta 12 tallas o tamaños.";
  if (draft.variants.length > 0 && draft.sizeKind !== "talla" && draft.sizeKind !== "tamano") {
    return "Elige si el comprador va a escoger una talla o un tamaño.";
  }
  const seen = new Set<string>();
  for (const name of draft.variants) {
    if (!validSizeName(name)) {
      return "Cada talla o tamaño puede tener hasta 24 caracteres: letras, números, punto, guion o barra. Escribe una por línea.";
    }
    const key = name.toLocaleLowerCase("es");
    if (seen.has(key)) return "Hay dos tallas o tamaños con el mismo nombre.";
    seen.add(key);
  }
  if (!Number.isInteger(draft.price) || draft.price <= 0) {
    return "Escribe un precio de venta mayor que cero, en pesos y sin centavos.";
  }
  if (!Number.isInteger(draft.cost) || draft.cost < 0) return "Escribe el costo del producto en pesos.";
  if (!Number.isInteger(draft.shipping) || draft.shipping < 0) return "Escribe el envío estimado en pesos.";
  if (!Number.isInteger(draft.commissions) || draft.commissions < 0) {
    return "Escribe las comisiones estimadas en pesos.";
  }
  return null;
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