import { notFound } from "next/navigation";
import { ConfirmationScreen } from "@/components/store/confirmation-screen";
import { toCustomerOrder } from "@/lib/store-order";
import { publicOrderMedia } from "@/app/tienda/pedido/[id]/order-page-media";
import { listPublicProducts } from "@/server/catalog-store";
import { getOrder } from "@/server/order-store";
import { getStoreIdentity } from "@/server/store-identity";

export const dynamic = "force-dynamic";

export { generateMetadata } from "@/app/tienda/pedido/[id]/order-page-metadata";

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ t?: string; nuevo?: string; ya?: string }>;
}) {
  const { id } = await params;
  const { t, nuevo, ya } = await searchParams;
  const order = await getOrder(id);
  if (!order || !t || order.viewToken !== t) notFound();
  const [published, identity] = await Promise.all([listPublicProducts(), getStoreIdentity()]);
  const { images, sizes } = publicOrderMedia(published);
  return (
    <ConfirmationScreen
      order={toCustomerOrder(order)}
      justPlaced={nuevo === "1"}
      repeated={ya === "1"}
      images={images}
      sizes={sizes}
      token={t}
      storeName={identity.name}
      storeWhatsapp={identity.whatsapp}
    />
  );
}
