"use client";

import { moneyInput } from "@/components/panel/order-panel-shared";

export function FreightMoneyField({
  id,
  name,
  label,
  value,
  onChange,
  canManageOrderMoney,
  help,
  show,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  canManageOrderMoney: boolean;
  help: string;
  show: boolean;
}) {
  if (!show) {
    return name === "collectionCost" ? null : <input type="hidden" name={name} value="" />;
  }

  return (
    <label className="text-sm font-semibold" htmlFor={id}>
      {label}
      <input
        id={id}
        name={name}
        inputMode="numeric"
        value={value}
        readOnly={!canManageOrderMoney}
        onChange={(event) => onChange(event.target.value)}
        className={moneyInput(canManageOrderMoney)}
      />
      <span className="mt-1 block font-normal leading-5 text-muted">{help}</span>
    </label>
  );
}
