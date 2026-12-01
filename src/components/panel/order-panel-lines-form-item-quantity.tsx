"use client";

import { moneyInput } from "@/components/panel/order-panel-shared";
import type { LinesFormItemQuantityProps } from "@/components/panel/order-panel-lines-form-item-quantity-props";

export function LinesFormItemQuantity({
  line,
  index,
  orderId,
  lines,
  setLines,
  canManageOrderMoney,
}: LinesFormItemQuantityProps) {
  return (
    <div className="flex items-end gap-2">
      <label className="w-28 shrink-0 text-sm font-semibold" htmlFor={`cantidad-${orderId}-${index}`}>
        Cantidad
        <input
          id={`cantidad-${orderId}-${index}`}
          title="Escribirla no guarda sola. No es dinero cobrado."
          inputMode="numeric"
          value={line.quantity}
          readOnly={!canManageOrderMoney}
          onChange={(event) =>
            setLines((current) => current.map((item, position) => (position === index ? { ...item, quantity: event.target.value } : item)))
          }
          className={moneyInput(canManageOrderMoney)}
        />
      </label>
      {canManageOrderMoney && lines.length > 1 ? (
        <nav aria-label="Línea" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span>
          <button
            type="button"
            title="Quitarla de esta lista no guarda sola. No es dinero cobrado."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold"
            onClick={() => setLines((current) => current.filter((_, position) => position !== index))}
          >
            Quitar
          </button>
        </nav>
      ) : null}
    </div>
  );
}