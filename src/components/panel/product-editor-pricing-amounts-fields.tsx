"use client";

import { MoneyField } from "@/components/panel/product-editor-shared";
import type { ProductEditorPricingAmountsFieldsProps } from "@/components/panel/product-editor-pricing-amounts-fields-props";

const AMOUNT_FIELDS = [
  { key: "price", label: "Precio", title: "Precio de venta" },
  { key: "cost", label: "Costo", title: "Costo del producto" },
  { key: "shipping", label: "Envío", title: "Envío estimado" },
  { key: "commissions", label: "Comisiones", title: "Comisiones estimadas" },
] as const;

export function ProductEditorPricingAmountsFields({
  amounts,
  setAmounts,
  canManageCommerce,
}: ProductEditorPricingAmountsFieldsProps) {
  return (
    <div className="mt-1.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {AMOUNT_FIELDS.map(({ key, label, title }) => (
        <MoneyField
          key={key}
          label={label}
          name={key}
          title={title}
          value={amounts[key]}
          readOnly={!canManageCommerce}
          onValue={(value) => setAmounts((current) => ({ ...current, [key]: value }))}
        />
      ))}
    </div>
  );
}
