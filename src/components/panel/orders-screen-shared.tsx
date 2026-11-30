import Link from "next/link";
import type { ReactNode } from "react";
import { phonesMatchLast10 } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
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
  orderFocusHref,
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

export const orderGrid = "md:grid-cols-[6.75rem_minmax(0,1.5fr)_8.75rem_12.5rem_4.25rem]";
export const queueGrid = "md:grid-cols-[6.5rem_minmax(0,1.1fr)_minmax(0,1.35fr)_minmax(8.75rem,auto)]";

export const ORDER_SPANS: Array<{ id: OrderSpan; label: string }> = [
  { id: "todo", label: "Todo" },
  { id: "hoy", label: "Hoy" },
  { id: "7d", label: "7 días" },
  { id: "30d", label: "30 días" },
];

export function StatusFilter({
  label,
  count,
  selected,
  onSelect,
}: {
  label: string;
  count: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={cx(
        "min-h-9 rounded-[10px] px-2.5 text-sm font-semibold",
        selected ? "bg-primary text-on-dark" : "border border-line bg-card text-muted",
      )}
      onClick={onSelect}
    >
      {label}
      <span className="ml-1 tabular-nums">{count}</span>
    </button>
  );
}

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

export function SummaryCard({
  label,
  value,
  detail,
  numbers = [],
  extra,
}: {
  label: string;
  value: string;
  detail: string;
  numbers?: string[];
  extra?: ReactNode;
}) {
  return (
    <div className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
      <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{label}</dt>
      <dd className="mt-1 text-lg font-extrabold tabular-nums">{value}</dd>
      <dd className="mt-0.5 text-xs leading-5 text-muted">{detail}</dd>
      {numbers.length > 0 ? (
        <dd>
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            {numbers.map((number) => (
              <li key={number}>
                <Link href={orderFocusHref(number)} className="text-sm font-semibold text-accent-strong">
                  {number}
                </Link>
              </li>
            ))}
          </ul>
        </dd>
      ) : null}
      {extra ? <dd className="mt-2">{extra}</dd> : null}
    </div>
  );
}

export function OrderLinks({ numbers, lead }: { numbers: string[]; lead: "de" | ":" }) {
  if (numbers.length === 0) return null;
  return (
    <>
      {lead === "de" ? " de " : ": "}
      {numbers.map((number, index) => (
        <span key={number}>
          {index === 0 ? "" : index === numbers.length - 1 ? " y " : ", "}
          <Link href={orderFocusHref(number)} className="font-semibold text-accent-strong">
            {number}
          </Link>
        </span>
      ))}
    </>
  );
}
