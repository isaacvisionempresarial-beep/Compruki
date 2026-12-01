import { randomUUID } from "node:crypto";
import {
  bogotaNow,
  changeSummary,
  isSizeKind,
  type CatalogProduct,
  type ProductDraft,
  type ProductImageType,
} from "@/lib/catalog";
const cashNote = "No es dinero cobrado. Los pedidos ya anotados siguen con sus cifras.";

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

  const parts = [historyLead.trim(), changeSummary(current ?? null, draft), ...applied.notes];
  const moneySame =
    !!current &&
    current.price === draft.price &&
    current.cost === draft.cost &&
    current.shipping === draft.shipping &&
    current.commissions === draft.commissions &&
    current.published === draft.published;
  if (moneySame && parts.some((part) => part.trim())) {
    parts.push("El precio y la publicación no cambiaron.");
  }
  const note = parts.filter(Boolean).join(" ");
  const summary = note ? `${note} ${cashNote}` : `Alta del producto. ${cashNote}`;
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

  if (!current || note) {
    next.history = [
      ...next.history,
      {
        id: `his_${randomUUID().slice(0, 8)}`,
        changedAt: now,
        actorName,
        price: next.price,
        cost: next.cost,
        shipping: next.shipping,
        commissions: next.commissions,
        published: next.published,
        available: next.available,
        summary,
      },
    ];
  }

  return next;
}