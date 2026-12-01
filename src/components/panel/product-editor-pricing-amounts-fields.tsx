"use client";

import type { Dispatch, SetStateAction } from "react";
import { MoneyField } from "@/components/panel/product-editor-shared";

type Amounts = { price: string; cost: string; shipping: string; commissions: string };

export function ProductEditorPricingAmountsFields({
  amounts,
  setAmounts,
  canManageCommerce,
}: {
  amounts: Amounts;
  setAmounts: Dispatch<SetStateAction<Amounts>>;
  canManageCommerce: boolean;
}) {
  return (
    <div className="mt-1.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      <MoneyField
        label="Precio"
        name="price"
        title="Precio de venta"
        value={amounts.price}
        readOnly={!canManageCommerce}
        onValue={(price) => setAmounts((current) => ({ ...current, price }))}
      />
      <MoneyField
        label="Costo"
        name="cost"
        title="Costo del producto"
        value={amounts.cost}
        readOnly={!canManageCommerce}
        onValue={(cost) => setAmounts((current) => ({ ...current, cost }))}
      />
      <MoneyField
        label="Envío"
        name="shipping"
        title="Envío estimado"
        value={amounts.shipping}
        readOnly={!canManageCommerce}
        onValue={(shipping) => setAmounts((current) => ({ ...current, shipping }))}
      />
      <MoneyField
        label="Comisiones"
        name="commissions"
        title="Comisiones estimadas"
        value={amounts.commissions}
        readOnly={!canManageCommerce}
        onValue={(commissions) => setAmounts((current) => ({ ...current, commissions }))}
      />
    </div>
  );
}
