"use client";

import { CheckoutDeliverySection } from "@/components/store/checkout-delivery-section";
import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";

type Checkout = ReturnType<typeof useCheckoutScreen>;

export function CheckoutScreenFormDelivery({ checkout }: { checkout: Checkout }) {
  return (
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
  );
}
