import { isSizeKind, normalizeAssets, PRODUCT_IMAGE_TYPES, type CatalogProduct } from "@/lib/catalog";
export function normalizeStoredProduct(product: CatalogProduct) {
  const image = PRODUCT_IMAGE_TYPES.find((type) => type === product.image) ?? null;
  return {
    ...product,
    category: typeof product.category === "string" ? product.category : "",
    highlights: typeof product.highlights === "string" ? product.highlights : "",
    answers: typeof product.answers === "string" ? product.answers : "",
    image, assets: normalizeAssets(product.assets, image),
    variants: Array.isArray(product.variants) ? product.variants.filter((name): name is string => typeof name === "string" && name.trim().length > 0).map((name) => name.trim()) : [],
    sizeKind: Array.isArray(product.variants) && product.variants.length > 0 && isSizeKind(product.sizeKind) ? product.sizeKind : undefined,
  };
}
