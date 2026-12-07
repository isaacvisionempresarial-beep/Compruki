import { isSizeKind, normalizeAssets, PRODUCT_IMAGE_TYPES, type CatalogProduct } from "@/lib/catalog";

export function normalizeStoredProduct(product: CatalogProduct) {
  const image = PRODUCT_IMAGE_TYPES.find((type) => type === product.image) ?? null;
  const stockRaw = Math.floor(Number((product as CatalogProduct).stock));
  const stock = Number.isFinite(stockRaw) ? Math.max(0, Math.min(999999, stockRaw)) : 0;
  return {
    ...product,
    category: typeof product.category === "string" ? product.category : "",
    highlights: typeof product.highlights === "string" ? product.highlights : "",
    includes: typeof product.includes === "string" ? product.includes : "",
    includesEnabled: product.includesEnabled === true,
    usage: typeof product.usage === "string" ? product.usage : "",
    usageEnabled: product.usageEnabled === true,
    answers: typeof product.answers === "string" ? product.answers : "",
    warehouseCity: typeof product.warehouseCity === "string" ? product.warehouseCity : "",
    supplierContact: typeof product.supplierContact === "string" ? product.supplierContact : "",
    stock,
    image,
    assets: normalizeAssets(product.assets, image),
    variants: Array.isArray(product.variants)
      ? product.variants
          .filter((name): name is string => typeof name === "string" && name.trim().length > 0)
          .map((name) => name.trim())
      : [],
    sizeKind:
      Array.isArray(product.variants) && product.variants.length > 0 && isSizeKind(product.sizeKind)
        ? product.sizeKind
        : undefined,
  };
}
