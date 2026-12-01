import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OrderEditor } from "@/components/panel/orders-screen";
import { resolveOrderPageAgentPreviews } from "@/app/panel/pedidos/[number]/order-page-agent-previews";
import { buildOrderPageEditorProps } from "@/app/panel/pedidos/[number]/order-page-editor-props";
import { loadOrderPageData } from "@/app/panel/pedidos/[number]/order-page-load";
import { listOrders } from "@/server/order-store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ number: string }> }): Promise<Metadata> {
  const { number } = await params;
  const order = (await listOrders()).find((item) => item.number === decodeURIComponent(number));
  return { title: order ? `Pedido ${order.number}` : "No encontrado" };
}

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ number: string }>;
  searchParams: Promise<{
    lecturaPedido?: string;
    prepararPedido?: string;
    borradorMensaje?: string;
    borradorPosventa?: string;
    seguimiento?: string;
    seguimientoError?: string;
    agente?: string;
    agenteError?: string;
  }>;
}) {
  const { number } = await params;
  const query = await searchParams;
  const decoded = decodeURIComponent(number);
  const data = await loadOrderPageData();
  const order = data.orders.find((item) => item.number === decoded);
  if (!order) notFound();

  const previews = resolveOrderPageAgentPreviews(order.number, query);
  return <OrderEditor {...buildOrderPageEditorProps(order, data, previews, query)} />;
}
