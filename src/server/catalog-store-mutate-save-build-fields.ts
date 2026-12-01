import {
  bogotaNow,
  isSizeKind,
  type CatalogProduct,
  type ProductDraft,
  type ProductImageType,
} from "@/lib/catalog";

export function buildSavedProductFields(
  draft: ProductDraft,
  current: CatalogProduct | undefined,
  productId: string,
  applied: {
    image: ProductImageType | null;
    assets: CatalogProduct["assets"];
  },
): CatalogProduct {
  const now = bogotaNow();
  return {
    id: productId,
    title: draft.title.trim(),
    description: draft.description.trim(),
    highlights: draft.highlights.trim(),
    answers: draft.answers.trim(),
    sku: draft.sku.trim().toUpperCase(),
    externalRef: draft.externalRef.trim(),
    category: draft.category.trim(),
    price: draft.price,
    cost: draft.cost,
    shipping: draft.shipping,
    commissions: draft.commissions,
    published: draft.published,
    available: draft.available,
    image: applied.image,
    assets: applied.assets,
    variants: draft.variants,
    ...(draft.variants.length > 0 && isSizeKind(draft.sizeKind) ? { sizeKind: draft.sizeKind } : {}),
    createdAt: current?.createdAt ?? now,
    updatedAt: now,
    history: current?.history ?? [],
  };
}
