"use client";

import { useActionState, useState } from "react";
import { formatCop } from "@/lib/format";
import { type CustomerOrder } from "@/lib/store-order";
import { chooseCustomerSizeAction } from "@/server/customer-lookup";
import { sizeInitial, type CustomerImages, type CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { CustomerSizeFormLine } from "@/components/store/confirmation-customer-size-line";
import {
  customerSizeFormLabels,
  customerSizeFormPreview,
  customerSizeFormSaveState,
} from "@/components/store/confirmation-customer-size-form-shared";

export function CustomerSizeForm({
  order,
  token,
  images,
  choices,
}: {
  order: CustomerOrder;
  token: string;
  images: CustomerImages[];
  choices: Array<CustomerSizeChoice | null>;
}) {
  const [state, action, pending] = useActionState(chooseCustomerSizeAction, sizeInitial);
  const [picked, setPicked] = useState(order.lines.map((line) => line.variant ?? ""));
  const { onlySize, onlyFit, saveLabel, hint } = customerSizeFormLabels(choices);
  const { canSave, wasMissing } = customerSizeFormSaveState(order, choices, picked);
  const preview = customerSizeFormPreview(order, choices, picked, canSave, onlySize, onlyFit, wasMissing);

  return (
    <form action={action} className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="token" value={token} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Líneas</p>
      <h2 className="mt-0.5 text-sm font-semibold">Productos</h2>
      <ul className="mt-2 space-y-2">
        {order.lines.map((line, index) => (
          <CustomerSizeFormLine
            key={`${line.sku}:${line.variant ?? ""}:${index}`}
            line={line}
            index={index}
            choice={choices[index] ?? null}
            images={images}
            picked={picked[index] ?? ""}
            onPick={(value) =>
              setPicked((current) => current.map((item, position) => (position === index ? value : item)))
            }
          />
        ))}
      </ul>
      <p className="mt-3 flex justify-between border-t border-line pt-3 font-extrabold">
        <span>Total al recibir</span>
        <span className="tabular-nums">{formatCop(order.total)}</span>
      </p>
      <p className="mt-2 text-xs leading-5 text-muted">{hint}</p>
      {preview ? <p className="mt-2 text-sm leading-5 text-ink">{preview}</p> : null}
      {state.error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="Guardarla no cambia el total guardado ni cobra."
          disabled={pending || !canSave}
          className={`inline-flex h-9 scroll-mb-24 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Guardando…" : saveLabel}
        </button>
      </nav>
    </form>
  );
}