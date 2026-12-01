"use client";

import { useState } from "react";
import { type StoreOrder } from "@/lib/store-order";
import { MotivoMessagePreview } from "@/components/panel/order-panel-shared-motivo-preview";
import { buttonTone } from "@/components/panel/order-panel-shared-primitives";
import { ReasonActionFields } from "@/components/panel/order-panel-shared-reason-action-fields";
import { ReasonActionTools } from "@/components/panel/order-panel-shared-reason-action-tools";

function reasonActionStatus(intent: string): StoreOrder["status"] | null {
  if (intent === "cancelar") return "cancelado";
  if (intent === "incidencia") return "incidencia";
  if (intent === "devolver") return "devuelto";
  return null;
}

export function ReasonAction({
  order,
  item,
  action,
  pending,
  error,
}: {
  order: StoreOrder;
  item: { id: string; label: string; tone: keyof typeof buttonTone };
  action: (payload: FormData) => void;
  pending: boolean;
  error: string | null;
}) {
  const [reason, setReason] = useState("");
  const spoken = reason.trim().replace(/\s+/g, " ");
  const canApply = Boolean(spoken) && spoken.length <= 160;
  const nextStatus = reasonActionStatus(item.id);
  return (
    <form action={action} className="basis-full grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <ReasonActionFields order={order} itemId={item.id} reason={reason} setReason={setReason} />
      <MotivoMessagePreview
        order={order}
        next={spoken}
        canSave={canApply}
        status={nextStatus ?? undefined}
        lead="Si aplicas, el mensaje para el cliente queda así. El total guardado no cambia."
      />
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      <ReasonActionTools label={item.label} tone={item.tone} pending={pending} canApply={canApply} />
    </form>
  );
}
