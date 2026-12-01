"use client";

import { useMemo, useState } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { readCampaignSkus } from "@/lib/campaign";
import { citiesForDepartment } from "@/lib/colombia-places";
import { useCart } from "@/components/store/cart-state";
import { buildCheckoutDerived } from "@/components/store/use-checkout-screen-derived";
import { useCheckoutScreenForm } from "@/components/store/use-checkout-screen-form";

export function useCheckoutScreen(
  products: PublicProduct[],
  defaults?: { customerName?: string; phone?: string },
) {
  const cart = useCart();
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [campaignSkus] = useState(() => readCampaignSkus());
  const form = useCheckoutScreenForm(defaults);
  const cities = useMemo(() => citiesForDepartment(form.department), [form.department]);
  const derived = buildCheckoutDerived({
    products,
    lines: cart.lines,
    idempotencyKey,
    customerName: form.customerName,
    phone: form.phone,
    documentId: form.documentId,
    city: form.city,
    department: form.department,
    address: form.address,
    reference: form.reference,
    accepted: form.accepted,
  });

  return {
    cart,
    idempotencyKey,
    campaignSkus,
    ...form,
    cities,
    ...derived,
  };
}
