"use client";

import { useActionState, useState } from "react";
import { validateCustomerReason, type StoreOrder } from "@/lib/store-order";
import { saveIncidenceReasonAction, saveReturnReasonAction } from "@/server/store-actions";
import { FormTools, initialState, MotivoMessagePreview } from "@/components/panel/order-panel-shared";

export function ReturnReasonForm({ order }: { order: StoreOrder }) {
  const [reasonState, reasonAction, reasonPending] = useActionState(saveReturnReasonAction, initialState);
  const [reason, setReason] = useState(order.customerReason ?? "");
  const [syncedReason, setSyncedReason] = useState(order.customerReason);
  if (order.customerReason !== syncedReason) {
    setSyncedReason(order.customerReason);
    setReason(order.customerReason ?? "");
  }
  const next = validateCustomerReason(reason).value ?? "";
  const current = (order.customerReason ?? "").trim().replace(/\s+/g, " ");
  const canSave = Boolean(next) && next !== current;

  if (order.status !== "devuelto") return null;

  return (
    <form action={reasonAction} className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Devolución</p>
      <label className="text-sm font-semibold" htmlFor={`motivo-devolucion-${order.id}`}>
        Motivo de la devolución
        <textarea
          id={`motivo-devolucion-${order.id}`}
          name="customerReason"
          rows={3}
          maxLength={160}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Lo ve en su pedido y en el mensaje. Vacío o sin un cambio: el botón queda bloqueado. No cambia el estado ni
          sale en el texto para Dropi. El total guardado no cambia.
        </span>
      </label>
      <MotivoMessagePreview order={order} next={next} canSave={canSave} />
      {reasonState.orderId === order.id && reasonState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {reasonState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          disabled={reasonPending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            reasonPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          {reasonPending ? "Guardando…" : "Guardar motivo"}
        </button>
      </FormTools>
    </form>
  );
}

export function IncidenceReasonForm({ order }: { order: StoreOrder }) {
  const [reasonState, reasonAction, reasonPending] = useActionState(saveIncidenceReasonAction, initialState);
  const [reason, setReason] = useState(order.customerReason ?? "");
  const [syncedReason, setSyncedReason] = useState(order.customerReason);
  if (order.customerReason !== syncedReason) {
    setSyncedReason(order.customerReason);
    setReason(order.customerReason ?? "");
  }
  const next = validateCustomerReason(reason).value ?? "";
  const current = (order.customerReason ?? "").trim().replace(/\s+/g, " ");
  const canSave = Boolean(next) && next !== current;

  if (order.status !== "incidencia") return null;

  return (
    <form action={reasonAction} className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Incidencia</p>
      <label className="text-sm font-semibold" htmlFor={`motivo-incidencia-${order.id}`}>
        Motivo de la incidencia
        <textarea
          id={`motivo-incidencia-${order.id}`}
          name="customerReason"
          rows={3}
          maxLength={160}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Lo ve en su pedido y en el mensaje. Vacío o sin un cambio: el botón queda bloqueado. Sin este motivo no se
          resuelve. Anotarlo no la resuelve ni sale en el texto para Dropi. El total guardado no cambia.
        </span>
      </label>
      <MotivoMessagePreview order={order} next={next} canSave={canSave} />
      {reasonState.orderId === order.id && reasonState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {reasonState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
         
          disabled={reasonPending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            reasonPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          {reasonPending ? "Guardando…" : "Guardar motivo"}
        </button>
      </FormTools>
    </form>
  );
}
