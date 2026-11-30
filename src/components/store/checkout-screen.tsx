"use client";

import { useActionState, useMemo, useState } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { readCampaignSkus } from "@/lib/campaign";
import { variantFits } from "@/lib/catalog";
import { citiesForDepartment } from "@/lib/colombia-places";
import { useCart } from "@/components/store/cart-state";
import { customerDeliveryPreviewText, normalizePhone, orderTotal, validateCheckout } from "@/lib/store-order";
import { placeOrderAction, type PlaceOrderState } from "@/server/store-actions";
import { CheckoutDeliverySection } from "@/components/store/checkout-delivery-section";
import { CheckoutPaymentSection } from "@/components/store/checkout-payment-section";
import { CheckoutScreenHeader } from "@/components/store/checkout-screen-header";
import { CheckoutBlockedState, CheckoutLoadingState } from "@/components/store/checkout-screen-states";
import { CheckoutSummarySection } from "@/components/store/checkout-summary-section";

const initialState: PlaceOrderState = { error: null };

export function CheckoutScreen({
  products,
  defaults,
}: {
  products: PublicProduct[];
  defaults?: { customerName?: string; phone?: string };
}) {
  const cart = useCart();
  const [state, formAction, pending] = useActionState(placeOrderAction, initialState);
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [campaignSkus] = useState(() => readCampaignSkus());
  const [customerName, setCustomerName] = useState(defaults?.customerName ?? "");
  const [phone, setPhone] = useState(defaults?.phone ?? "");
  const [documentId, setDocumentId] = useState("");
  const [city, setCity] = useState("");
  const [department, setDepartment] = useState("");
  const [address, setAddress] = useState("");
  const [reference, setReference] = useState("");
  const [accepted, setAccepted] = useState(false);
  const cities = useMemo(() => citiesForDepartment(department), [department]);
  const rows = cart.lines.map((line) => ({
    line,
    product: products.find((item) => item.sku === line.sku) ?? null,
  }));
  const payable = rows.filter(
    (row) => row.product?.available && variantFits(row.product.variants, row.line.variant),
  );
  const total = orderTotal(payable.map((row) => ({ unitPrice: row.product?.price ?? 0, quantity: row.line.quantity })));
  const payload = payable.map((row) => ({ sku: row.line.sku, quantity: row.line.quantity, variant: row.line.variant }));
  const blocked = rows.some((row) => !payable.includes(row));
  const checkoutError = validateCheckout({
    idempotencyKey,
    customerName,
    phone,
    document: documentId,
    city,
    department,
    address,
    reference,
    accepted,
    lines: payload,
  });
  const canConfirm = !checkoutError;
  const handoff = canConfirm
    ? customerDeliveryPreviewText({
        number: "sin número",
        customerName: customerName.trim(),
        phone: normalizePhone(phone),
        document: documentId.trim() || undefined,
        department: department.trim().replace(/\s+/g, " "),
        city: city.trim(),
        address: address.trim(),
        reference: reference.trim(),
        lines: payable.map(({ line, product }) => ({
          sku: line.sku,
          title: product?.title ?? line.sku,
          variant: line.variant,
          sizeKind: line.sizeKind ?? product?.sizeKind ?? undefined,
          unitPrice: product?.price ?? 0,
          quantity: line.quantity,
        })),
        total,
      })
    : null;

  if (!cart.ready) {
    return <CheckoutLoadingState />;
  }

  if (blocked || payload.length === 0) {
    return <CheckoutBlockedState />;
  }

  return (
    <div className="space-y-3">
      <CheckoutScreenHeader total={total} />

      <form action={formAction} className="store-rise grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]" style={{ animationDelay: "120ms" }}>
        <input type="hidden" name="idempotencyKey" value={idempotencyKey} />
        <input type="hidden" name="lines" value={JSON.stringify(payload)} />
        <input
          type="hidden"
          name="campaignSkus"
          value={JSON.stringify(payload.filter((line) => campaignSkus.includes(line.sku)).map((line) => line.sku))}
        />

        <div className="space-y-3 lg:order-2">
          <CheckoutSummarySection payable={payable} total={total} />
        </div>

        <div className="space-y-3 lg:order-1">
          <CheckoutDeliverySection
            customerName={customerName}
            setCustomerName={setCustomerName}
            phone={phone}
            setPhone={setPhone}
            documentId={documentId}
            setDocumentId={setDocumentId}
            department={department}
            setDepartment={setDepartment}
            city={city}
            setCity={setCity}
            address={address}
            setAddress={setAddress}
            reference={reference}
            setReference={setReference}
            cities={cities}
          />

          <CheckoutPaymentSection
            accepted={accepted}
            setAccepted={setAccepted}
            state={state}
            handoff={handoff}
            total={total}
            pending={pending}
            canConfirm={canConfirm}
          />
        </div>
      </form>
    </div>
  );
}