import {
  bogotaNow,
  changeSummary,
  isSizeKind,
  type CatalogProduct,
  type ProductDraft,
  type ProductImageType,
} from "@/lib/catalog";
import {
  appendProductHistory,
  buildHistoryNote,
} from "@/server/catalog-store-mutate-save-build-history";

export function buildSavedProduct(
  draft: ProductDraft,
  current: CatalogProduct | undefined,
  productId: string,
  applied: {
    error: string | null;
    image: ProductImageType | null;
    assets: CatalogProduct["assets"];
    notes: string[];
  },
  actorName: string,
  historyLead: string,
): CatalogProduct {
  const now = bogotaNow();
  const note = buildHistoryNote(
    current,
    draft,
    historyLead,
    changeSummary(current ?? null, draft),
    applied.notes,
  );
  const next: CatalogProduct = {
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

  return appendProductHistory(next, current, note, actorName);
}
