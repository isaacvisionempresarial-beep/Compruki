import { sizeChoiceLabel } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import { lineMargin, orderRealizedMargin, recordedReturnFreight } from "@/lib/order-costs";
import type { SizeGuide } from "@/lib/order-size";
import type { CloseOrder, ProductResult } from "@/lib/order-close-types";

const CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

export function resultsByProduct(orders: CloseOrder[], guides: SizeGuide[] = []) {
  const rows = new Map<string, ProductResult>();

  for (const order of orders) {
    const returned = order.status === "devuelto";
    const confirmed = CONFIRMED.includes(order.status);
    const realized = order.status === "entregado" && order.collected;
    if (!returned && !confirmed) continue;

    for (const line of order.lines) {
      const current = rows.get(line.sku) ?? {
        sku: line.sku,
        title: line.title,
        confirmedUnits: 0,
        confirmedAmount: 0,
        estimatedMargin: 0,
        estimatedMissingUnits: 0,
        realizedUnits: 0,
        realizedMargin: 0,
        realizedMissingUnits: 0,
        returnedUnits: 0,
        returnedAmount: 0,
        returnFreight: 0,
        sizes: [],
        sources: [],
      };
      const source = current.sources.find((item) => item.number === order.number) ?? {
        number: order.number,
        status: order.status,
        confirmed,
        realized,
        returned,
        missingCost: false,
      };
      if (!current.sources.includes(source)) current.sources.push(source);
      const amount = line.unitPrice * line.quantity;
      const margin = lineMargin(line);
      const realizedMargin = realized ? orderRealizedMargin(order) : null;

      if (margin === null) source.missingCost = true;
      if (confirmed) {
        current.confirmedUnits += line.quantity;
        current.confirmedAmount += amount;
        if (margin === null) current.estimatedMissingUnits += line.quantity;
        else current.estimatedMargin += margin;
      }
      if (realized) {
        current.realizedUnits += line.quantity;
        if (realizedMargin === null) current.realizedMissingUnits += line.quantity;
        else if (order.lines.length === 1) current.realizedMargin += realizedMargin;
        else if (margin !== null) current.realizedMargin += margin;
      }
      if (returned) {
        current.returnedUnits += line.quantity;
        current.returnedAmount += amount;
        if (order.lines.length === 1) current.returnFreight += recordedReturnFreight(order);
      }
      const guide = guides.find((item) => item.sku === line.sku);
      const chosen = (line.variant ?? "").trim();
      const label = chosen
        ? sizeChoiceLabel(line.sizeKind ?? guide?.sizeKind ?? undefined, chosen)
        : guide?.sizeKind && guide.variants.length > 0
          ? guide.sizeKind === "tamano"
            ? "Sin tamaño anotado"
            : "Sin talla anotada"
          : "";
      if (label && (confirmed || returned)) {
        const bucket = current.sizes.find((item) => item.label === label) ?? { label, confirmedUnits: 0, returnedUnits: 0 };
        if (!current.sizes.includes(bucket)) current.sizes.push(bucket);
        if (confirmed) bucket.confirmedUnits += line.quantity;
        if (returned) bucket.returnedUnits += line.quantity;
      }
      rows.set(line.sku, current);
    }
  }

  for (const row of rows.values()) {
    row.sizes.sort((left, right) => {
      const leftMissing = left.label.startsWith("Sin ");
      const rightMissing = right.label.startsWith("Sin ");
      if (leftMissing !== rightMissing) return leftMissing ? 1 : -1;
      return left.label.localeCompare(right.label, "es");
    });
    row.sources.sort((left, right) => right.number.localeCompare(left.number, "es"));
  }

  return [...rows.values()].sort((a, b) => a.title.localeCompare(b.title, "es"));
}