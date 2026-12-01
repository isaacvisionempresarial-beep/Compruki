import { parsePesos, parseVariants, productMargin, type CatalogProduct } from "@/lib/catalog";
import type { ProductEditorMediaBindings } from "@/components/panel/use-product-editor-media";

export function deriveProductEditorForm({
  product,
  media,
  title,
  description,
  highlights,
  answers,
  sku,
  externalRef,
  category,
  variantsText,
  sizeKind,
  published,
  unavailable,
  amounts,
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
  variantsText: string;
  sizeKind: string;
  published: boolean;
  unavailable: boolean;
  amounts: { price: string; cost: string; shipping: string; commissions: string };
}) {
  const { pendingPreviews, videoPreview, removed, clearVideo } = media;

  const price = parsePesos(amounts.price);
  const cost = parsePesos(amounts.cost);
  const shipping = parsePesos(amounts.shipping);
  const commissions = parsePesos(amounts.commissions);
  const amountsReady = price !== null && cost !== null && shipping !== null && commissions !== null;
  const margin = amountsReady
    ? productMargin({ price: price!, cost: cost!, shipping: shipping!, commissions: commissions! })
    : null;
  const draftVariants = parseVariants(variantsText);
  const draftSizeKind = draftVariants.length > 0 ? sizeKind : "";
  const fieldsReady = Boolean(title.trim() && sku.trim() && amountsReady && (draftVariants.length === 0 || draftSizeKind));
  const unchanged = Boolean(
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

  return { margin, canSave: fieldsReady && !unchanged, fieldsReady };
}
