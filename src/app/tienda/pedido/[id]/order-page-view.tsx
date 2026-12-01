import { notFound } from "next/navigation";
import { ConfirmationScreen } from "@/components/store/confirmation-screen";
import { toCustomerOrder } from "@/lib/store-order";
import { publicOrderMedia } from "@/app/tienda/pedido/[id]/order-page-media";
import { listPublicProducts } from "@/server/catalog-store";
import { getOrder } from "@/server/order-store";
import { getStoreIdentity } from "@/server/store-identity";

export type OrderPageQuery = { t?: string; nuevo?: string; ya?: string };

export async function renderOrderPage(id: string, { t, nuevo, ya }: OrderPageQuery) {
  const order = await getOrder(id); if (!order || !t || order.viewToken !== t) notFound();
  const [published, identity] = await Promise.all([listPublicProducts(), getStoreIdentity()]);
  const { images, sizes } = publicOrderMedia(published);
  return (
    <ConfirmationScreen
      order={toCustomerOrder(order)} justPlaced={nuevo === "1"} repeated={ya === "1"} images={images} sizes={sizes}
      token={t} storeName={identity.name} storeWhatsapp={identity.whatsapp}
    />
  );
}
