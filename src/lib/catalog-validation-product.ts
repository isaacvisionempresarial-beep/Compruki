import type { CatalogProduct, ProductDraft } from "@/lib/catalog-types";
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