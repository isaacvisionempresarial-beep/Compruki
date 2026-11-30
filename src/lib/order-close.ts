/** Períodos, resumen de cierre y resultados por producto. */
import { bogotaNow, sizeChoiceLabel, type SizeKind } from "@/lib/catalog";
import type { OrderStatus, Period } from "@/lib/demo-data";
import {
  appliedCollectionCost,
  lineMargin,
  orderMargin,
  orderRealizedMargin,
  recordedReturnFreight,
} from "@/lib/order-costs";
import type { SizeGuide } from "@/lib/order-size";

export type CloseOrder = {
  number: string;
  status: OrderStatus;
  collected: boolean;
  createdAt: string;
  total: number;
  history?: Array<{ at: string; summary: string }>;
  lines: Array<{
    sku: string;
    title: string;
    unitPrice: number;
    quantity: number;
    variant?: string;
    sizeKind?: SizeKind;
    unitCost?: number;
    unitShipping?: number;
    unitCommissions?: number;
  }>;
  actualShipping?: number;
  collectionCost?: number;
  returnFreight?: number;
};

function dateInSpan(iso: string, span: Period, today: string) {
  const todayMs = Date.parse(`${today}T00:00:00-05:00`);
  const ms = Date.parse(`${iso.slice(0, 10)}T00:00:00-05:00`);
  if (Number.isNaN(todayMs) || Number.isNaN(ms)) return false;
  const days = Math.round((todayMs - ms) / 86_400_000);
  const maxDays = span === "hoy" ? 0 : span === "7d" ? 6 : 29;
  return days >= 0 && days <= maxDays;
}

export function storeOrdersInPeriod<T extends CloseOrder>(orders: T[], period: Period, today = bogotaNow().slice(0, 10)) {
  return orders.filter((order) => dateInSpan(order.createdAt, period, today));
}

export function periodPhrase(period: Period) {
  if (period === "hoy") return "hoy";
  if (period === "7d") return "los últimos 7 días";
  return "los últimos 30 días";
}

export type OrderSpan = Period | "todo";
export type CloseBasis = "creados" | "movidos";

export function orderTouchedInSpan(
  order: Pick<CloseOrder, "createdAt" | "history">,
  span: OrderSpan,
  today = bogotaNow().slice(0, 10),
) {
  if (span === "todo") return true;
  if (dateInSpan(order.createdAt, span, today)) return true;
  return (order.history ?? []).some((event) => dateInSpan(event.at, span, today));
}

export function ordersInSpan<T extends CloseOrder>(
  orders: T[],
  span: OrderSpan,
  today = bogotaNow().slice(0, 10),
  basis: CloseBasis = "creados",
) {
  if (span === "todo") return orders;
  if (basis === "movidos") return orders.filter((order) => orderTouchedInSpan(order, span, today));
  return storeOrdersInPeriod(orders, span, today);
}

export function spanPhrase(span: OrderSpan) {
  if (span === "todo") return "todos los pedidos";
  return periodPhrase(span);
}

export function closePhrase(period: Period, basis: CloseBasis = "creados") {
  const when = periodPhrase(period);
  if (basis === "movidos") return `movimientos de ${when}`;
  return when === "hoy" ? "pedidos creados hoy" : `pedidos creados en ${when}`;
}

export function closeSpanPhrase(span: OrderSpan, basis: CloseBasis = "creados") {
  if (span === "todo") return "todos los pedidos";
  return closePhrase(span, basis);
}


const CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

export function orderNumbers(orders: CloseOrder[]) {
  return orders.map((order) => order.number).sort((left, right) => right.localeCompare(left, "es"));
}

function sumTotals(orders: CloseOrder[]) {
  return orders.reduce((sum, order) => sum + order.total, 0);
}

function marginGroups(orders: CloseOrder[], marginFor: (order: CloseOrder) => number | null) {
  const counted: CloseOrder[] = [];
  const missing: CloseOrder[] = [];
  for (const order of orders) {
    if (marginFor(order) === null) missing.push(order);
    else counted.push(order);
  }
  return { counted: orderNumbers(counted), missing: orderNumbers(missing) };
}

function marginOf(orders: CloseOrder[], marginFor: (order: CloseOrder) => number | null) {
  let amount = 0;
  let missing = 0;
  for (const order of orders) {
    const margin = marginFor(order);
    if (margin === null) missing += 1;
    else amount += margin;
  }
  return { amount, missing };
}

export function summarizeStoreOrders(orders: CloseOrder[]) {
  const active = orders.filter((order) => order.status !== "cancelado" && order.status !== "devuelto");
  const confirmed = active.filter((order) => CONFIRMED.includes(order.status));
  const delivered = active.filter((order) => order.status === "entregado");
  const collected = delivered.filter((order) => order.collected);
  const returned = orders.filter((order) => order.status === "devuelto");
  const returnFreight = returned.reduce((sum, order) => sum + recordedReturnFreight(order), 0);
  const realized = marginOf(collected, orderRealizedMargin);
  const collectionCost = collected.reduce((sum, order) => sum + appliedCollectionCost(order), 0);
  const estimatedGroups = marginGroups(confirmed, orderMargin);
  const realizedGroups = marginGroups(collected, orderRealizedMargin);

  return {
    registered: { count: active.length, amount: sumTotals(active), numbers: orderNumbers(active) },
    confirmed: { count: confirmed.length, amount: sumTotals(confirmed), numbers: orderNumbers(confirmed) },
    delivered: { count: delivered.length, amount: sumTotals(delivered), numbers: orderNumbers(delivered) },
    collected: { count: collected.length, amount: sumTotals(collected), numbers: orderNumbers(collected) },
    returned: { count: returned.length, amount: sumTotals(returned), numbers: orderNumbers(returned) },
    estimatedMargin: {
      ...marginOf(confirmed, orderMargin),
      numbers: estimatedGroups.counted,
      missingNumbers: estimatedGroups.missing,
    },
    realized: {
      amount: realized.amount - returnFreight,
      missing: realized.missing,
      numbers: realizedGroups.counted,
      missingNumbers: realizedGroups.missing,
    },
    returnFreight,
    returnFreightNumbers: orderNumbers(returned.filter((order) => recordedReturnFreight(order) > 0)),
    collectionCost,
    collectionCostNumbers: orderNumbers(collected.filter((order) => appliedCollectionCost(order) > 0)),
  };
}

export type SizeCount = {
  label: string;
  confirmedUnits: number;
  returnedUnits: number;
};

export type ProductSource = {
  number: string;
  status: OrderStatus;
  confirmed: boolean;
  realized: boolean;
  returned: boolean;
  missingCost: boolean;
};

export type ProductResult = {
  sku: string;
  title: string;
  confirmedUnits: number;
  confirmedAmount: number;
  estimatedMargin: number;
  estimatedMissingUnits: number;
  realizedUnits: number;
  realizedMargin: number;
  realizedMissingUnits: number;
  returnedUnits: number;
  returnedAmount: number;
  returnFreight: number;
  sizes: SizeCount[];
  sources: ProductSource[];
};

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

export function orderCountPhrase(count: number) {
  return count === 1 ? "1 pedido" : `${count} pedidos`;
}

export function listedNumbers(numbers: string[]) {
  return numbers.length > 0 ? ` ${numbers.join(", ")}.` : "";
}


const RESULT_PERIODS: Period[] = ["hoy", "7d", "30d"];

export function widerPeriodWithResults<T extends CloseOrder>(
  orders: T[],
  period: Period,
  guides: SizeGuide[] = [],
  today = bogotaNow().slice(0, 10),
  basis: CloseBasis = "creados",
) {
  const start = RESULT_PERIODS.indexOf(period);
  for (const candidate of RESULT_PERIODS.slice(start + 1)) {
    if (resultsByProduct(ordersInSpan(orders, candidate, today, basis), guides).length > 0) return candidate;
  }
  return null;
}

