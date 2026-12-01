import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OrderEditor } from "@/components/panel/orders-screen";
import { resolveOrderPageAgentPreviews } from "@/app/panel/pedidos/[number]/order-page-agent-previews";
import { loadOrderPageData } from "@/app/panel/pedidos/[number]/order-page-load";
import { listOrders } from "@/server/order-store";
import { hasPermission } from "@/server/panel-auth";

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

  return (
    <OrderEditor
      order={order}
      orders={data.orders}
      products={data.products}
      sizeGuides={data.sizeGuides}
      priceGuides={data.priceGuides}
      costGuides={data.costGuides}
      canManageOrderMoney={hasPermission(data.access, "orders_money")}
      orderReading={previews.reading}
      orderReadingEnabled={data.policy06.ok}
      orderReadingError={!previews.prepareFocused ? previews.ag06Error : null}
      orderPrepare={previews.prepare}
      orderPrepareEnabled={data.policy06.ok}
      orderPrepareError={previews.prepareFocused ? previews.ag06Error : null}
      customerDraft={previews.customerDraft}
      customerDraftEnabled={data.policy07.ok}
      customerDraftError={previews.agent === "AG-07" ? previews.agentError : null}
      supportDraft={previews.supportDraft}
      supportDraftEnabled={data.policy09.ok}
      supportDraftError={previews.agent === "AG-09" ? previews.agentError : null}
      followupFlash={query.seguimiento === "1"}
      followupError={query.seguimientoError?.trim() || null}
    />
  );
}
