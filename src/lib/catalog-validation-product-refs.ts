import type { CatalogProduct, ProductDraft } from "@/lib/catalog-types";

export function validateProductRefs(draft: ProductDraft, products: CatalogProduct[]) {
  const sku = draft.sku.trim().toUpperCase(), externalRef = draft.externalRef.trim(), category = draft.category.trim();
  if (!sku) return "Escribe el SKU interno.";
  if (!/^[A-Z0-9-]{3,32}$/.test(sku)) return "El SKU usa letras, números y guiones, entre 3 y 32 caracteres.";
  if (products.some((product) => product.sku === sku && product.id !== draft.id)) return "Ese SKU ya está en el catálogo.";
  if (externalRef.length > 40) return "La referencia del proveedor es demasiado larga.";
  if (category.length > 40) return "La categoría no puede pasar de 40 caracteres.";
  if (category && !/^[\p{L}\p{N}]+(?: [\p{L}\p{N}]+)*$/u.test(category)) return "La categoría usa letras y números. Puedes separar palabras con un espacio.";
  return "";
}
