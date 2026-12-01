import {
  isSizeKind,
  normalizeAssets,
  PRODUCT_IMAGE_TYPES,
  type CatalogProduct,
} from "@/lib/catalog";
import { loadProducts, saveProducts } from "@/server/pg-persistence";

export async function readProducts() {
  const parsed = await loadProducts();
  return parsed.map((product) => ({
    ...product,
    category: typeof product.category === "string" ? product.category : "",
    highlights: typeof product.highlights === "string" ? product.highlights : "",
    answers: typeof product.answers === "string" ? product.answers : "",
    image: PRODUCT_IMAGE_TYPES.find((type) => type === product.image) ?? null,
    assets: normalizeAssets(product.assets, PRODUCT_IMAGE_TYPES.find((type) => type === product.image) ?? null),
    variants: Array.isArray(product.variants)
      ? product.variants.filter((name): name is string => typeof name === "string" && name.trim().length > 0).map((name) => name.trim())
      : [],
    sizeKind:
      Array.isArray(product.variants) && product.variants.length > 0 && isSizeKind(product.sizeKind) ? product.sizeKind : undefined,
  }));
}

export async function writeProducts(products: CatalogProduct[]) {
  await saveProducts(products);
}
