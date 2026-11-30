import { phonesMatchLast10 } from "@/lib/crm-contacts";
import type { OrderStatus } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import {
  accountHoldNote,
  attentionQueues,
  awaitsDropiNumber,
  catalogCostQueueNote,
  collectedWithoutCost,
  confirmQueueNote,
  costDrift,
  costDriftNote,
  costQueueWarning,
  dispatchQueueNote,
  missingDepartmentNote,
  missingSizeNote,
  needsBuyerNoteReview,
  needsCatalogCost,
  needsClosedDepartment,
  needsClosedDropiNumber,
  needsCustomerNotice,
  needsDepartment,
  needsIncidenceDropiNumber,
  needsIncidenceReason,
  needsReturnFreight,
  needsReturnReason,
  orderCostCopyNote,
  orderPriceStayNote,
  prepareQueueNote,
  priceDrift,
  readyToConfirm,
  readyToDispatch,
  readyToPrepare,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function matchesOrder(
  order: StoreOrder,
  query: string,
  guides: SizeGuide[],
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
) {
  if (!query) return true;
  if (phonesMatchLast10(order.phone, query)) return true;
  return [
    orderPriceStayNote(order, priceGuides),
    costDriftNote(costDrift(order, costGuides)),
    orderCostCopyNote(order, costGuides),
    priceDrift(order, priceGuides).length > 0 || costDrift(order, costGuides).length > 0
      ? accountHoldNote(order.status)
      : "",
    order.number,
    order.customerName,
    order.city,
    order.department ?? "",
    order.phone,
    order.document ?? "",
    order.address,
    order.reference,
    order.providerRef ?? "",
    order.internalNote ?? "",
    order.customerReason ?? "",
    order.buyerNote ?? "",
    order.customerNotifiedAt ? "avisé" : "",
    order.buyerNoteSeenAt ? "leí aviso" : "",
    order.campaignEntry ? "campaña" : "",
    awaitsDropiNumber(order) || needsClosedDropiNumber(order) || needsIncidenceDropiNumber(order)
      ? "dropi"
      : "",
    needsDepartment(order) || needsClosedDepartment(order) ? "departamento" : "",
    missingSizeNote(order, guides),
    catalogCostQueueNote(order),
    collectedWithoutCost(order) ? "utilidad" : "",
    needsBuyerNoteReview(order) ? "aviso comprador cliente" : "",
    needsCustomerNotice(order) ? "avisar aviso" : "",
    needsIncidenceReason(order) ? "motivo incidencia" : "",
    needsReturnReason(order) ? "motivo devolución" : "",
    needsReturnFreight(order) ? "flete devolución" : "",
    readyToConfirm(order, guides) ? "confirmar" : "",
    readyToPrepare(order) ? "preparación preparar" : "",
    readyToDispatch(order) ? "despacho preparación" : "",
    ...order.lines.flatMap((line) => [line.title, line.sku, line.variant ?? ""]),
  ].some((value) => value.toLocaleLowerCase("es").includes(query));
}

export function emptyListMessage(query: string, status: OrderStatus | "todos", span: OrderSpan) {
  if (query && status !== "todos") return "Ningún pedido de ese estado coincide con la búsqueda.";
  if (query) return "Ningún pedido coincide con la búsqueda.";
  if (span !== "todo" && status === "todos") {
    return "No hay pedidos en este período. La cola Por atender no cambia.";
  }
  return "No hay pedidos en este estado.";
}

export function workQueues(
  orders: StoreOrder[],
  guides: SizeGuide[],
  canManageOrderMoney: boolean,
  costGuides: CostGuide[] = [],
) {
  return attentionQueues(orders, guides, canManageOrderMoney, costGuides);
}

export function rowWarnings(order: StoreOrder, guides: SizeGuide[], canManageOrderMoney = true) {
  const notes: string[] = [];
  const confirm = confirmQueueNote(order, guides);
  if (confirm) notes.push(confirm);
  const size = missingSizeNote(order, guides);
  if (size) notes.push(size);
  if (needsIncidenceReason(order)) notes.push("Falta el motivo de la incidencia. El total guardado no cambia.");
  if (needsReturnReason(order)) notes.push("Falta el motivo de la devolución. El total guardado no cambia.");
  if (needsReturnFreight(order)) {
    notes.push(
      canManageOrderMoney
        ? "Falta el flete de la devolución. El total guardado no cambia."
        : "Falta el flete de la devolución. Lo anota el propietario. El total guardado no cambia.",
    );
  }
  const department = missingDepartmentNote(order);
  if (department && !confirm) notes.push(department);
  if (readyToPrepare(order)) notes.push(prepareQueueNote(order));
  if (readyToDispatch(order)) notes.push(dispatchQueueNote(order));
  if (needsCustomerNotice(order)) notes.push("Falta avisarle al cliente. El total guardado no cambia.");
  if (needsCatalogCost(order) && notes.length < 2) {
    notes.push(
      canManageOrderMoney
        ? costQueueWarning(order)
        : "Falta el costo en el pedido. Lo copia el propietario. El total guardado no cambia.",
    );
  }
  return notes.slice(0, 2);
}

export function realizedDetail(summary: {
  returnFreight: number;
  collectionCost: number;
}) {
  const notes: string[] = [];
  if (summary.returnFreight > 0) notes.push(`resta ${formatCop(summary.returnFreight)} de flete de devolución`);
  if (summary.collectionCost > 0) {
    notes.push(`usa ${formatCop(summary.collectionCost)} de recaudo real en lugar de las comisiones estimadas`);
  }
  if (notes.length === 0) return "Entregado y cobrado, menos fletes de devolución anotados. No es el total guardado.";
  return `Ya ${notes.join(" y ")}. No es el total guardado.`;
}

export function countLabel(count: number) {
  return count === 1 ? "1 pedido" : `${count} pedidos`;
}