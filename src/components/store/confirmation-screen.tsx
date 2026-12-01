"use client";

import { ConfirmationHero } from "@/components/store/confirmation-hero";
import { ConfirmationNextStep } from "@/components/store/confirmation-next-step";
import { ConfirmationScreenDetails } from "@/components/store/confirmation-screen-details";
import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { confirmationHeroCopy } from "@/components/store/confirmation-screen-copy";
import { useConfirmationScreenClear } from "@/components/store/confirmation-screen-clear";
import {
  orderWhatsAppText,
  whatsAppHref,
  type CustomerOrder,
} from "@/lib/store-order";

export type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";

export function ConfirmationScreen({
  order,
  justPlaced,
  repeated = false,
  images = [],
  sizes = [],
  token = "",
  storeName = "",
  storeWhatsapp = "",
}: {
  order: CustomerOrder;
  justPlaced: boolean;
  repeated?: boolean;
  images?: CustomerImages[];
  sizes?: CustomerSizeChoice[];
  token?: string;
  storeName?: string;
  storeWhatsapp?: string;
}) {
  useConfirmationScreenClear(justPlaced, repeated);
  const contactHref = storeWhatsapp
    ? whatsAppHref(storeWhatsapp, orderWhatsAppText(order.number, storeName))
    : null;
  const { heroEyebrow, heroNote } = confirmationHeroCopy(order, justPlaced, repeated);
  const editable = order.status === "pendiente_confirmacion" && token;

  return (
    <div className="space-y-2.5">
      <ConfirmationHero order={order} heroEyebrow={heroEyebrow} heroNote={heroNote} />
      <ConfirmationNextStep order={order} contactHref={contactHref} />
      <ConfirmationScreenDetails order={order} images={images} sizes={sizes} token={token} editable={editable} />
    </div>
  );
}
