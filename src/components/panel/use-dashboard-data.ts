import { useMemo } from "react";
import { productSearchHaystack } from "@/components/panel/dashboard-products";
import { attentionQueueIsOwnerMoney } from "@/lib/store-order";
import { type Period } from "@/lib/demo-data";
import {
  accountHoldNote,
  attentionCostAside,
  attentionQueues,
  awaitsDropiNumber,
  costDrift,
  costDriftNote,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  orderCostCopyNote,
  orderPriceStayNote,
  ordersInSpan,
  periodCostShiftNote,
  priceDrift,
  resultsByProduct,
  summarizeStoreOrders,
  widerPeriodWithResults,
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function useDashboardData({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  today,
  storePeriod,
  basis,
  query,
  canManageOrderMoney,
}: {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  today: string;
  storePeriod: Period;
  basis: CloseBasis;
  query: string;
  canManageOrderMoney: boolean;
}) {
  const storeInPeriod = useMemo(
    () => ordersInSpan(storeOrders, storePeriod, today, basis),
    [storeOrders, storePeriod, today, basis],
  );
  const storeSummary = useMemo(() => summarizeStoreOrders(storeInPeriod), [storeInPeriod]);
  const periodShift = useMemo(() => {
    const seen = new Set(storeInPeriod.map((order) => order.number));
    return periodCostShiftNote(storeInPeriod, costGuides, "este período", storeOrders.filter((order) => !seen.has(order.number)));
  }, [costGuides, storeInPeriod, storeOrders]);
  const productRows = useMemo(() => resultsByProduct(storeInPeriod, sizeGuides), [storeInPeriod, sizeGuides]);
  const widerStorePeriod =
    productRows.length === 0 ? widerPeriodWithResults(storeOrders, storePeriod, sizeGuides, today, basis) : null;
  const productResults = useMemo(() => {
    if (!query) return productRows;
    return productRows.filter((row) =>
      productSearchHaystack(row, storeInPeriod, storeOrders, priceGuides, costGuides).some((value) => value.toLocaleLowerCase("es").includes(query)),
    );
  }, [costGuides, priceGuides, productRows, query, storeInPeriod, storeOrders]);
  const attention = useMemo(
    () => attentionQueues(storeOrders, sizeGuides, canManageOrderMoney, costGuides),
    [storeOrders, sizeGuides, canManageOrderMoney, costGuides],
  );
  const waiting = useMemo(() => {
    const rows = attention.flatMap((queue) => queue.rows.map((row) => ({ ...row, queueTitle: queue.title })));
    if (!query) return rows;
    return rows.filter((row) =>
      [
        row.queueTitle,
        row.note,
        row.cta,
        ...row.also,
        row.order.number,
        row.order.customerName,
        row.order.city,
        row.order.department ?? "",
        row.order.campaignEntry ? "campaña" : "",
        priceDrift(row.order, priceGuides).length > 0 ? "la ficha cambió" : "",
        orderPriceStayNote(row.order, priceGuides),
        costDriftNote(costDrift(row.order, costGuides)),
        orderCostCopyNote(row.order, costGuides),
        attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney),
        priceDrift(row.order, priceGuides).length > 0 || costDrift(row.order, costGuides).length > 0 ? accountHoldNote(row.order.status) : "",
        ...row.order.lines.flatMap((line) => [line.title, line.sku, line.variant ?? ""]),
      ].some((value) => value.toLocaleLowerCase("es").includes(query)),
    );
  }, [attention, canManageOrderMoney, costGuides, priceGuides, query]);

  const orderWork = useMemo(() => {
    let yours = 0;
    let ownerMoney = 0;
    for (const queue of attention) {
      const money = attentionQueueIsOwnerMoney(queue.id);
      if (!canManageOrderMoney && money) ownerMoney += queue.rows.length;
      else yours += queue.rows.length;
    }
    return { yours, ownerMoney };
  }, [attention, canManageOrderMoney]);

  const syncWorkCount = useMemo(
    () =>
      storeOrders.filter(
        (order) => awaitsDropiNumber(order) || needsIncidenceDropiNumber(order) || needsClosedDropiNumber(order),
      ).length,
    [storeOrders],
  );

  const storeCards = [
    { label: "Registrados", ...storeSummary.registered, hint: "Sin cancelados ni devueltos. No es cobro." },
    { label: "Confirmados", ...storeSummary.confirmed, hint: "Ya confirmados. No es cobro." },
    { label: "Entregados", ...storeSummary.delivered, hint: "Estado entregado. No es cobro." },
    { label: "Cobrados", ...storeSummary.collected, hint: "Marcados cobrados. No es utilidad." },
  ];

  return {
    storeInPeriod,
    storeSummary,
    periodShift,
    productRows,
    widerStorePeriod,
    productResults,
    attention,
    waiting,
    orderWork,
    syncWorkCount,
    storeCards,
  };
}