import { randomUUID } from "node:crypto";
import { bogotaNow, type CatalogProduct } from "@/lib/catalog";

export { buildHistoryNote } from "@/server/catalog-store-mutate-save-build-history-note";

const cashNote = "No es dinero cobrado. Los pedidos ya anotados siguen con sus cifras.";

export function appendProductHistory(
  next: CatalogProduct,
  current: CatalogProduct | undefined,
  note: string,
  actorName: string,
): CatalogProduct {
  if (!current || note) {
    const summary = note ? `${note} ${cashNote}` : `Alta del producto. ${cashNote}`;
    return {
      ...next,
      history: [
        ...next.history,
        {
          id: `his_${randomUUID().slice(0, 8)}`,
          changedAt: bogotaNow(),
          actorName,
          price: next.price,
          cost: next.cost,
          shipping: next.shipping,
          commissions: next.commissions,
          published: next.published,
          available: next.available,
          summary,
        },
      ],
    };
  }
  return next;
}
