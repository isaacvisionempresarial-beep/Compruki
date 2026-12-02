"use client";

import { useMemo } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { citiesForDepartment } from "@/lib/colombia-places";
import { useCart } from "@/components/store/cart-state";
import { buildCheckoutDerived } from "@/components/store/use-checkout-screen-derived";
import { useCheckoutScreenForm } from "@/components/store/use-checkout-screen-form";
import { useCheckoutScreenKeys } from "@/components/store/use-checkout-screen-keys";

export function useCheckoutScreen(products: PublicProduct[], defaults?: { customerName?: string; phone?: string }) {
  const cart = useCart(), keys = useCheckoutScreenKeys(), form = useCheckoutScreenForm(defaults);
  const cities = useMemo(() => citiesForDepartment(form.department), [form.department]);
  const derived = buildCheckoutDerived({ products, lines: cart.lines, ...keys, ...form });

  return { cart, ...keys, ...form, cities, ...derived };
}
