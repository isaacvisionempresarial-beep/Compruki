"use client";

import { useState } from "react";
import { type StoreOrder } from "@/lib/store-order";
import { MotivoMessagePreview } from "@/components/panel/order-panel-shared-motivo-preview";
import { buttonTone } from "@/components/panel/order-panel-shared-primitives";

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
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="intent" value={item.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Motivo</p>
      <label className="text-sm font-semibold" htmlFor={`motivo-${order.id}-${item.id}`}>
        Motivo para el cliente
        <textarea
          id={`motivo-${order.id}-${item.id}`}
          name="customerReason"
          rows={3}
          maxLength={160}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block text-xs font-normal leading-5 text-muted">
          Hasta 160 caracteres. Vacío bloquea el botón. No sale en Dropi. El total guardado no cambia.
          {item.id === "devolver" && order.collected ? " Se quita la marca de cobro." : ""}
        </span>
      </label>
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
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="No cambia el total guardado ni cobra en esta pantalla."
          disabled={pending || !canApply}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] px-3 text-sm font-semibold ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          } ${buttonTone[item.tone]}`}
        >
          {item.label}
        </button>
      </nav>
    </form>
  );
}