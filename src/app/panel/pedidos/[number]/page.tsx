import { OrderEditor } from "@/components/panel/orders-screen";
import { loadOrderPageProps } from "@/app/panel/pedidos/[number]/order-page-props";
import type { OrderPageQuery } from "@/app/panel/pedidos/[number]/order-page-query";
export const dynamic = "force-dynamic";
export { generateMetadata } from "@/app/panel/pedidos/[number]/order-page-metadata";
export default async function OrderPage({ params, searchParams }: { params: Promise<{ number: string }>; searchParams: Promise<OrderPageQuery> }) {
  return <OrderEditor {...await loadOrderPageProps((await params).number, await searchParams)} />;
}
