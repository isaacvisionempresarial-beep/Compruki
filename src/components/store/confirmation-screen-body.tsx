import { ConfirmationScreenDetails } from "@/components/store/confirmation-screen-details";
import { ConfirmationScreenTop } from "@/components/store/confirmation-screen-body-top";
import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import type { CustomerOrder } from "@/lib/store-order";

export type ConfirmationScreenProps = { order: CustomerOrder; justPlaced: boolean; repeated?: boolean; images?: CustomerImages[]; sizes?: CustomerSizeChoice[];
  token?: string; storeName?: string; storeWhatsapp?: string };

export function ConfirmationScreenBody({ order, justPlaced, repeated = false, images = [], sizes = [], token = "", storeName = "", storeWhatsapp = "" }: ConfirmationScreenProps) {
  return (
    <div className="space-y-2.5">
      <ConfirmationScreenTop order={order} justPlaced={justPlaced} repeated={repeated} storeName={storeName} storeWhatsapp={storeWhatsapp} />
      <ConfirmationScreenDetails order={order} images={images} sizes={sizes} token={token} editable={order.status === "pendiente_confirmacion" && token} />
    </div>
  );
}
