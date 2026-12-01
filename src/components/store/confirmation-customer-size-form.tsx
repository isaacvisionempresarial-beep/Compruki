"use client";

import { useActionState, useState } from "react";
import { type CustomerOrder } from "@/lib/store-order";
import { chooseCustomerSizeAction } from "@/server/customer-lookup";
import { sizeInitial, type CustomerImages, type CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { CustomerSizeFormLine } from "@/components/store/confirmation-customer-size-line";
import { CustomerSizeFormFooter } from "@/components/store/confirmation-customer-size-form-footer";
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
      <CustomerSizeFormFooter
        order={order}
        hint={hint}
        preview={preview}
        error={state.error}
        pending={pending}
        canSave={canSave}
        saveLabel={saveLabel}
      />
    </form>
  );
}
