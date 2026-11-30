"use client";

import { useEffect } from "react";
import { useCart } from "@/components/store/cart-state";
import { ConfirmationCare } from "@/components/store/confirmation-care";
import { CustomerDelivery } from "@/components/store/confirmation-delivery";
import { ConfirmationHero } from "@/components/store/confirmation-hero";
import { ConfirmationNextStep } from "@/components/store/confirmation-next-step";
import { OrderProgress } from "@/components/store/confirmation-progress";
import { CustomerProducts, ProductList } from "@/components/store/confirmation-products";
import { ConfirmationReadonlyDelivery } from "@/components/store/confirmation-readonly-delivery";
import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { formatDay } from "@/lib/format";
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
  const { clear } = useCart();
  const contactHref = storeWhatsapp
    ? whatsAppHref(storeWhatsapp, orderWhatsAppText(order.number, storeName))
    : null;

  useEffect(() => {
    if (justPlaced || repeated) clear();
  }, [clear, justPlaced, repeated]);

  const heroEyebrow = repeated ? "Pedido ya pendiente" : justPlaced ? "Pedido registrado" : "Tu pedido";
  const heroNote = repeated
    ? "Ya estaba pendiente con estos productos y esta dirección. No se creó otro. El total guardado no cambió."
    : `Lo dejaste el ${formatDay(order.createdAt.slice(0, 10))}. El total guardado no cambia.`;

  const editable = order.status === "pendiente_confirmacion" && token;

  return (
    <div className="space-y-2.5">
      <ConfirmationHero order={order} heroEyebrow={heroEyebrow} heroNote={heroNote} />
      <ConfirmationNextStep order={order} contactHref={contactHref} />

      <div className="store-rise space-y-2.5" style={{ animationDelay: "140ms" }}>
        <OrderProgress order={order} sizes={sizes} />

        <div className="grid gap-2.5 lg:grid-cols-2">
          {editable ? (
            <CustomerDelivery order={order} token={token} />
          ) : (
            <ConfirmationReadonlyDelivery order={order} />
          )}

          {editable ? (
            <CustomerProducts order={order} token={token} images={images} sizes={sizes} />
          ) : (
            <ProductList order={order} images={images} />
          )}
        </div>

        <ConfirmationCare order={order} token={token} />
      </div>
    </div>
  );
}
