"use client";

import { useActionState, useState } from "react";
import { customerStatusNote, type CustomerOrder } from "@/lib/store-order";
import { cancelCustomerOrderAction } from "@/server/customer-lookup";
import { cancelInitial } from "@/components/store/confirmation-shared";

export function CustomerCancel({ order, token }: { order: CustomerOrder; token: string }) {
  const [state, action, pending] = useActionState(cancelCustomerOrderAction, cancelInitial);
  const [reason, setReason] = useState("");
  const next = reason.trim().replace(/\s+/g, " ");
  const canSave = Boolean(next) && next.length <= 160;
  const preview = canSave ? customerStatusNote("cancelado", next, true, order.collected) : null;

  return (
    <form action={action} className="rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="token" value={token} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cancelar</p>
      <label className="mt-0.5 block text-sm font-semibold" htmlFor="cancel-reason">
        Cancelar este pedido
        <textarea
          id="cancel-reason"
          name="reason"
          rows={3}
          maxLength={160}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm font-normal leading-5 focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
      </label>
      <p className="mt-1 text-xs leading-5 text-muted">
        Solo mientras sigue pendiente. Hasta 160 caracteres. Vacío no cancela. El total guardado no cambia.
      </p>
      {preview ? (
        <p className="mt-2 text-sm leading-5 text-ink">
          Si cancelas, ya no se paga al recibir. Nadie cobra aquí y el total guardado no cambia. En tu pedido queda así.
          <span className="mt-1 block font-normal text-muted">{preview}</span>
        </p>
      ) : null}
      {state.error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="Cancelarlo no cobra. El total guardado no cambia."
          disabled={pending || !canSave}
          className={`inline-flex h-9 scroll-mb-24 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-danger ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Cancelando…" : "Cancelar mi pedido"}
        </button>
      </nav>
    </form>
  );
}