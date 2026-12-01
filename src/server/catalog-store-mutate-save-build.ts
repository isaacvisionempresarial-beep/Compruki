import {
  changeSummary,
  type CatalogProduct,
  type ProductDraft,
  type ProductImageType,
} from "@/lib/catalog";
import {
  appendProductHistory,
  buildHistoryNote,
} from "@/server/catalog-store-mutate-save-build-history";
import { buildSavedProductFields } from "@/server/catalog-store-mutate-save-build-fields";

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
  const note = buildHistoryNote(
    current,
    draft,
    historyLead,
    changeSummary(current ?? null, draft),
    applied.notes,
  );
  const next = buildSavedProductFields(draft, current, productId, {
    image: applied.image,
    assets: applied.assets,
  });
  return appendProductHistory(next, current, note, actorName);
}
