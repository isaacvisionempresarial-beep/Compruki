import { useMemo } from "react";
import {
  attentionQueueIsOwnerMoney,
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
  priceDrift,
  summarizeStoreOrders,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

type StoreSummary = ReturnType<typeof summarizeStoreOrders>;

export function useDashboardDataAttention({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  query,
  canManageOrderMoney,
}: {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  query: string;
  canManageOrderMoney: boolean;
}) {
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
        priceDrift(row.order, priceGuides).length > 0 || costDrift(row.order, costGuides).length > 0
          ? accountHoldNote(row.order.status)
          : "",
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

  return { attention, waiting, orderWork, syncWorkCount };
}

export function buildDashboardStoreCards(storeSummary: StoreSummary) {
  return [
    { label: "Registrados", ...storeSummary.registered, hint: "Sin cancelados ni devueltos. No es cobro." },
    { label: "Confirmados", ...storeSummary.confirmed, hint: "Ya confirmados. No es cobro." },
    { label: "Entregados", ...storeSummary.delivered, hint: "Estado entregado. No es cobro." },
    { label: "Cobrados", ...storeSummary.collected, hint: "Marcados cobrados. No es utilidad." },
  ];
}