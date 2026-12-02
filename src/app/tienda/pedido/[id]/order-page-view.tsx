import { ConfirmationScreen } from "@/components/store/confirmation-screen";
import { toCustomerOrder } from "@/lib/store-order";
import { loadOrderPageView } from "@/app/tienda/pedido/[id]/order-page-data";
export type OrderPageQuery = { t?: string; nuevo?: string; ya?: string };
export async function renderOrderPage(id: string, { t, nuevo, ya }: OrderPageQuery) {
  const { order, token, identity, images, sizes } = await loadOrderPageView(id, t);
  return (
    <ConfirmationScreen
      order={toCustomerOrder(order)} justPlaced={nuevo === "1"} repeated={ya === "1"} images={images} sizes={sizes}
      token={token} storeName={identity.name} storeWhatsapp={identity.whatsapp}
    />
  );
}
