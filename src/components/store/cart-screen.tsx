"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import { DEFAULT_GROUPED_PURCHASE_SETTINGS } from "@/lib/grouped-purchase-types";
import type { LoyaltySettings } from "@/lib/loyalty-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { DEFAULT_PREPAID_PAYMENT_SETTINGS } from "@/lib/prepaid-payment-types";
import { prepaidDiscountCop } from "@/lib/prepaid-payment-math";
import { useCart } from "@/components/store/cart-state";
import { CartScreenBody } from "@/components/store/cart-screen-body";
import { CartLoadingState } from "@/components/store/cart-screen-states";
import { cartScreenDerived } from "@/components/store/cart-screen-derived";

export function CartScreen({
  products,
  buyerName = null,
  loyalty = null,
  grouped = DEFAULT_GROUPED_PURCHASE_SETTINGS,
  unitDiscountBySku = {},
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  prepaidUnitDiscountBySku = {},
}: {
  products: PublicProduct[];
  buyerName?: string | null;
  loyalty?: { balance: number; settings: LoyaltySettings } | null;
  grouped?: GroupedPurchaseSettings;
  unitDiscountBySku?: Record<string, number>;
  prepaid?: PrepaidPaymentSettings;
  prepaidUnitDiscountBySku?: Record<string, number>;
}) {
  const cart = useCart();
  const derived = cartScreenDerived(products, cart.lines, grouped, unitDiscountBySku);
  const prepaidDiscount = prepaid.enabled
    ? prepaidDiscountCop(
        derived.payable.map((row) => ({ sku: row.line.sku, quantity: row.line.quantity })),
        prepaidUnitDiscountBySku,
      )
    : 0;
  if (!cart.ready) return <CartLoadingState />;
  return (
    <CartScreenBody
      derived={derived}
      buyerName={buyerName}
      loyalty={loyalty}
      prepaid={prepaid}
      prepaidDiscount={prepaidDiscount}
    />
  );
}
