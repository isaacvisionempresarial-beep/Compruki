import type { CatalogProduct } from "@/lib/catalog";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";

export function productEditorFormUnchanged({
  product,
  media,
  title,
  description,
  highlights,
  answers,
  sku,
  externalRef,
  category,
  draftVariants,
  draftSizeKind,
  published,
  unavailable,
  price,
  cost,
  shipping,
  commissions,
}: {
  product: CatalogProduct | null;
  media: ProductEditorMediaBindings;
  title: string;
  description: string;
  highlights: string;
  answers: string;
  sku: string;
  externalRef: string;
  category: string;
  draftVariants: string[];
  draftSizeKind: string;
  published: boolean;
  unavailable: boolean;
  price: number | null;
  cost: number | null;
  shipping: number | null;
  commissions: number | null;
}) {
  const { pendingPreviews, videoPreview, removed, clearVideo } = media;
  return Boolean(
    product &&
      pendingPreviews.length === 0 &&
      !videoPreview &&
      removed.length === 0 &&
      !clearVideo &&
      title === product.title &&
      description === product.description &&
      highlights === product.highlights &&
      answers === product.answers &&
      sku === product.sku &&
      externalRef === product.externalRef &&
      category === product.category &&
      draftVariants.length === product.variants.length &&
      draftVariants.every((name, index) => name === product.variants[index]) &&
      draftSizeKind === (product.sizeKind ?? "") &&
      published === product.published &&
      unavailable === !product.available &&
      price === product.price &&
      cost === product.cost &&
      shipping === product.shipping &&
      commissions === product.commissions,
  );
}
