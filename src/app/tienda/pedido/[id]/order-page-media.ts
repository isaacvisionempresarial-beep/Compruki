import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import type { PublicProduct } from "@/server/catalog-store";

export function publicOrderMedia(published: PublicProduct[]): {
  images: CustomerImages[];
  sizes: CustomerSizeChoice[];
} {
  const images = published
    .filter((product) => product.images.length > 0)
    .map((product) => ({ sku: product.sku, images: product.images }));
  const sizes = published.flatMap((product) =>
    product.sizeKind && product.variants.length > 0
      ? [{ sku: product.sku, sizeKind: product.sizeKind, variants: product.variants }]
      : [],
  );
  return { images, sizes };
}
