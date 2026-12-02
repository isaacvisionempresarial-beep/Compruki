import { ConfirmationHero } from "@/components/store/confirmation-hero";
import { ConfirmationNextStep } from "@/components/store/confirmation-next-step";
import { confirmationHeroCopy } from "@/components/store/confirmation-screen-copy";
import { orderWhatsAppText, whatsAppHref, type CustomerOrder } from "@/lib/store-order";

export function ConfirmationScreenTop({ order, justPlaced, repeated, storeName, storeWhatsapp }: { order: CustomerOrder; justPlaced: boolean; repeated: boolean; storeName: string; storeWhatsapp: string }) {
  const contactHref = storeWhatsapp ? whatsAppHref(storeWhatsapp, orderWhatsAppText(order.number, storeName)) : null;
  return (
    <>
      <ConfirmationHero order={order} {...confirmationHeroCopy(order, justPlaced, repeated)} />
      <ConfirmationNextStep order={order} contactHref={contactHref} />
    </>
  );
}
