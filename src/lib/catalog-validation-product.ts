import type { CatalogProduct, ProductDraft } from "@/lib/catalog-types";
import { validateVariants } from "@/lib/catalog-validation-variants";
import { validateProductMoney } from "@/lib/catalog-validation-product-money";
import { validateProductRefs } from "@/lib/catalog-validation-product-refs";
import { validateProductText } from "@/lib/catalog-validation-product-text";

export function validateProduct(draft: ProductDraft, products: CatalogProduct[]) {
  const title = draft.title.trim();
  if (!title) return "Escribe el nombre del producto.";
  if (title.length > 120) return "El nombre no puede pasar de 120 caracteres.";
  return validateProductText(draft) || validateProductRefs(draft, products) || validateVariants(draft) || validateProductMoney(draft);
}
