import { notFound } from "next/navigation";
import { OrderEditor } from "@/components/panel/orders-screen";
import { resolveOrderPageAgentPreviews } from "@/app/panel/pedidos/[number]/order-page-agent-previews";
import { buildOrderPageEditorProps } from "@/app/panel/pedidos/[number]/order-page-editor-props";
import { loadOrderPageData } from "@/app/panel/pedidos/[number]/order-page-load";
import type { OrderPageQuery } from "@/app/panel/pedidos/[number]/order-page-query";

export const dynamic = "force-dynamic";

export { generateMetadata } from "@/app/panel/pedidos/[number]/order-page-metadata";

export default async function OrderPage({ params, searchParams }: { params: Promise<{ number: string }>; searchParams: Promise<OrderPageQuery> }) {
  const decoded = decodeURIComponent((await params).number);
  const query = await searchParams;
  const data = await loadOrderPageData();
  const order = data.orders.find((item) => item.number === decoded);
  if (!order) notFound();

  const previews = resolveOrderPageAgentPreviews(order.number, query);
  return <OrderEditor {...buildOrderPageEditorProps(order, data, previews, query)} />;
}
