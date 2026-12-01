import { randomUUID } from "node:crypto";
import { bogotaNow, type CatalogProduct } from "@/lib/catalog";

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

export function buildHistoryNote(
  current: CatalogProduct | undefined,
  draft: { price: number; cost: number; shipping: number; commissions: number; published: boolean },
  historyLead: string,
  changeSummary: string,
  appliedNotes: string[],
): string {
  const parts = [historyLead.trim(), changeSummary, ...appliedNotes];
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
  return parts.filter(Boolean).join(" ");
}
