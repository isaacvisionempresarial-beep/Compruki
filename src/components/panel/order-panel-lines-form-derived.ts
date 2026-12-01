import { orderMargin, type StoreOrder } from "@/lib/store-order";
import { linesFormSizeHold } from "@/components/panel/order-panel-lines-form-item";
import { linesFormHelpCopy } from "@/components/panel/order-panel-lines-form-help";
import type { LinesFormLine } from "@/components/panel/order-panel-lines-form-line";
import type { OrderableProduct } from "@/server/catalog-store";

export type { LinesFormLine } from "@/components/panel/order-panel-lines-form-line";

export function linesFormDerived(
  order: StoreOrder,
  lines: LinesFormLine[],
  products: OrderableProduct[],
  canManageOrderMoney: boolean,
  signature: string,
) {
  const preview = lines.reduce((sum, line) => {
    const quantity = Number(line.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) return Number.NaN;
    return sum + line.unitPrice * quantity;
  }, 0);
  const sizeHold = linesFormSizeHold(lines, products);
  const draftSignature = lines
    .map((line) => `${line.sku}:${line.variant ?? ""}:${line.sizeKind ?? ""}:${line.quantity}`)
    .join("|");
  const unchanged = draftSignature === signature;
  const moneyTouched =
    lines.length !== order.lines.length ||
    lines.some((line) => {
      const previous = order.lines.find(
        (item) => item.sku === line.sku && (item.variant ?? "") === line.sourceVariant,
      );
      return previous !== undefined && String(previous.quantity) !== line.quantity.trim();
    });
  const canSave = !sizeHold && !unchanged && Number.isFinite(preview) && (canManageOrderMoney || !moneyTouched);
  const quantityInvalid = !Number.isFinite(preview);
  const draftLines = Number.isFinite(preview)
    ? lines.map((line) => ({
        sku: line.sku,
        title: line.title,
        unitPrice: line.unitPrice,
        quantity: Number(line.quantity),
        variant: line.variant,
        ...(line.sizeKind ? { sizeKind: line.sizeKind } : {}),
        ...(typeof line.unitCost === "number" ? { unitCost: line.unitCost } : {}),
        ...(typeof line.unitShipping === "number" ? { unitShipping: line.unitShipping } : {}),
        ...(typeof line.unitCommissions === "number" ? { unitCommissions: line.unitCommissions } : {}),
      }))
    : null;
  const marginDraft = draftLines && !sizeHold ? orderMargin({ lines: draftLines }) : null;
  const currentMargin = orderMargin(order);
  const helpCopy = linesFormHelpCopy({
    canManageOrderMoney,
    quantityInvalid,
    preview,
    orderTotal: order.total,
    unchanged,
    marginDraft,
    currentMargin,
  });

  return { preview, sizeHold, unchanged, canSave, quantityInvalid, helpCopy };
}
