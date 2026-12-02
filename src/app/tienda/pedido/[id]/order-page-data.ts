import { notFound } from "next/navigation";
import { publicOrderMedia } from "@/app/tienda/pedido/[id]/order-page-media";
import { listPublicProducts } from "@/server/catalog-store";
import { getOrder } from "@/server/order-store";
import { getStoreIdentity } from "@/server/store-identity";
export async function loadOrderPageView(id: string, t?: string) {
  const order = await getOrder(id); if (!order || !t || order.viewToken !== t) notFound();
  const [published, identity] = await Promise.all([listPublicProducts(), getStoreIdentity()]);
  const { images, sizes } = publicOrderMedia(published);
  return { order, token: t, identity, images, sizes };
}
