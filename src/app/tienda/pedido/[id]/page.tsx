import { renderOrderPage, type OrderPageQuery } from "@/app/tienda/pedido/[id]/order-page-view";

export const dynamic = "force-dynamic";

export { generateMetadata } from "@/app/tienda/pedido/[id]/order-page-metadata";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<OrderPageQuery> };

export default async function OrderPage({ params, searchParams }: Props) {
  const { id } = await params;
  return renderOrderPage(id, await searchParams);
}
