"use client";

import { useActionState } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { placeOrderAction, type PlaceOrderState } from "@/server/store-actions";
import { CheckoutDeliverySection } from "@/components/store/checkout-delivery-section";
import { CheckoutPaymentSection } from "@/components/store/checkout-payment-section";
import { CheckoutScreenHeader } from "@/components/store/checkout-screen-header";
import { CheckoutBlockedState, CheckoutLoadingState } from "@/components/store/checkout-screen-states";
import { CheckoutSummarySection } from "@/components/store/checkout-summary-section";
import { useCheckoutScreen } from "@/components/store/use-checkout-screen";

const initialState: PlaceOrderState = { error: null };

export function CheckoutScreen({
  products,
  defaults,
}: {
  products: PublicProduct[];
  defaults?: { customerName?: string; phone?: string };
}) {
  const [state, formAction, pending] = useActionState(placeOrderAction, initialState);
  const checkout = useCheckoutScreen(products, defaults);

  if (!checkout.cart.ready) {
    return <CheckoutLoadingState />;
  }

  if (checkout.blocked || checkout.payload.length === 0) {
    return <CheckoutBlockedState />;
  }

  return (
    <div className="space-y-3">
      <CheckoutScreenHeader total={checkout.total} />

      <form action={formAction} className="store-rise grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]" style={{ animationDelay: "120ms" }}>
        <input type="hidden" name="idempotencyKey" value={checkout.idempotencyKey} />
        <input type="hidden" name="lines" value={JSON.stringify(checkout.payload)} />
        <input
          type="hidden"
          name="campaignSkus"
          value={JSON.stringify(checkout.payload.filter((line) => checkout.campaignSkus.includes(line.sku)).map((line) => line.sku))}
        />

        <div className="space-y-3 lg:order-2">
          <CheckoutSummarySection payable={checkout.payable} total={checkout.total} />
        </div>

        <div className="space-y-3 lg:order-1">
          <CheckoutDeliverySection
            customerName={checkout.customerName}
            setCustomerName={checkout.setCustomerName}
            phone={checkout.phone}
            setPhone={checkout.setPhone}
            documentId={checkout.documentId}
            setDocumentId={checkout.setDocumentId}
            department={checkout.department}
            setDepartment={checkout.setDepartment}
            city={checkout.city}
            setCity={checkout.setCity}
            address={checkout.address}
            setAddress={checkout.setAddress}
            reference={checkout.reference}
            setReference={checkout.setReference}
            cities={checkout.cities}
          />

          <CheckoutPaymentSection
            accepted={checkout.accepted}
            setAccepted={checkout.setAccepted}
            state={state}
            handoff={checkout.handoff}
            total={checkout.total}
            pending={pending}
            canConfirm={checkout.canConfirm}
          />
        </div>
      </form>
    </div>
  );
}