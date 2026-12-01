import { ConfirmationHero } from "@/components/store/confirmation-hero";
import { ConfirmationNextStep } from "@/components/store/confirmation-next-step";
import { ConfirmationScreenDetails } from "@/components/store/confirmation-screen-details";
import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { confirmationHeroCopy } from "@/components/store/confirmation-screen-copy";
import { orderWhatsAppText, whatsAppHref, type CustomerOrder } from "@/lib/store-order";

export type ConfirmationScreenProps = {
  order: CustomerOrder; justPlaced: boolean; repeated?: boolean; images?: CustomerImages[]; sizes?: CustomerSizeChoice[]; token?: string; storeName?: string; storeWhatsapp?: string;
};

export function ConfirmationScreenBody({ order, justPlaced, repeated = false, images = [], sizes = [], token = "", storeName = "", storeWhatsapp = "" }: ConfirmationScreenProps) {
  const contactHref = storeWhatsapp ? whatsAppHref(storeWhatsapp, orderWhatsAppText(order.number, storeName)) : null;

  return (
    <div className="space-y-2.5">
      <ConfirmationHero order={order} {...confirmationHeroCopy(order, justPlaced, repeated)} />
      <ConfirmationNextStep order={order} contactHref={contactHref} />
      <ConfirmationScreenDetails order={order} images={images} sizes={sizes} token={token} editable={order.status === "pendiente_confirmacion" && token} />
    </div>
  );
}
