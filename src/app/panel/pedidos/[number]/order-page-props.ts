import { notFound } from "next/navigation";
import { resolveOrderPageAgentPreviews } from "@/app/panel/pedidos/[number]/order-page-agent-previews";
import { buildOrderPageEditorProps } from "@/app/panel/pedidos/[number]/order-page-editor-props";
import { loadOrderPageData } from "@/app/panel/pedidos/[number]/order-page-load";
import type { OrderPageQuery } from "@/app/panel/pedidos/[number]/order-page-query";
export async function loadOrderPageProps(rawNumber: string, query: OrderPageQuery) {
  const decoded = decodeURIComponent(rawNumber);
  const data = await loadOrderPageData();
  const order = data.orders.find((item) => item.number === decoded);
  if (!order) notFound();
  return buildOrderPageEditorProps(order, data, resolveOrderPageAgentPreviews(order.number, query), query);
}
