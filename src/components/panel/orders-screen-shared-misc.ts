import type { OrderStatus } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import {
  attentionQueues,
  type CostGuide,
  type OrderSpan,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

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