"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { formatCop } from "@/lib/format";
import {
  collectedWithoutCost,
  customerMessage,
  orderMargin,
  ownerOnlyOrderIntent,
  orderRealizedMargin,
  recordedReturnFreight,
  type StoreOrder,
} from "@/lib/store-order";
import type { UpdateOrderState } from "@/server/store-actions";

export const initialState: UpdateOrderState = { error: null, orderId: null };

export const buttonTone = {
  primary: "bg-primary text-on-dark hover:bg-primary-soft",
  quiet: "border border-line bg-card text-ink",
  danger: "border border-danger/30 bg-danger-tint text-danger",
} as const;

export function moneyStatusAction(id: string) {
  return ownerOnlyOrderIntent(id);
}

export const freightInput =
  "mt-1 h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

export function FormTools({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <nav aria-label="Herramientas" className={`flex flex-wrap items-center gap-2${className ? ` ${className}` : ""}`}>
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      {children}
    </nav>
  );
}

export function moneyInput(canEdit: boolean) {
  return canEdit ? freightInput : freightInput.replace(" bg-card ", " bg-subtle ");
}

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

export function moneyNote(order: StoreOrder, margin: number | null) {
  const realized = orderRealizedMargin(order);
  if (order.status === "incidencia") {
    const lead =
      margin === null
        ? "Incidencia. No suma como venta confirmada mientras dure."
        : `Margen estimado ${formatCop(margin)}. No suma como venta confirmada mientras dure la incidencia.`;
    return `${lead} El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "cancelado") {
    const lead =
      margin === null
        ? "Cancelado. No entra en las ventas."
        : `Margen estimado ${formatCop(margin)}. No entra en las ventas.`;
    return `${lead} El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "devuelto") {
    const base =
      margin === null
        ? "Devuelto. No suma como venta. Este pedido no tenía el costo guardado."
        : `Devuelto. El margen estimado ${formatCop(margin)} deja de contar como utilidad realizada.`;
    const freight = recordedReturnFreight(order);
    const kept = ` El total guardado sigue en ${formatCop(order.total)}.`;
    return freight > 0 ? `${base} El flete de la devolución, ${formatCop(freight)}, sí resta.${kept}` : `${base}${kept}`;
  }
  if (margin === null) {
    if (order.status === "entregado" && order.collected) {
      const notes: string[] = [];
      if (typeof order.actualShipping === "number") notes.push(`el flete real en ${formatCop(order.actualShipping)}`);
      if (typeof order.collectionCost === "number") notes.push(`el recaudo real en ${formatCop(order.collectionCost)}`);
      const joined = notes.join(" y ");
      const saved = notes.length
        ? ` ${joined.charAt(0).toUpperCase()}${joined.slice(1)} ${notes.length === 1 ? "quedó anotado" : "quedaron anotados"}.`
        : "";
      return `Ya está cobrado. Sin el costo del producto no entra en la utilidad realizada.${saved} El total guardado sigue en ${formatCop(order.total)}.`;
    }
    if (order.status === "entregado") {
      return `Entregado. Sin el costo del producto no entra en la utilidad realizada. El cobro sigue pendiente. El total guardado sigue en ${formatCop(order.total)}.`;
    }
    return `Este pedido se guardó sin costo, envío ni comisiones. El margen no entra en el estimado ni en la utilidad. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "entregado" && order.collected && realized !== null && realized !== margin) {
    const because: string[] = [];
    if (typeof order.actualShipping === "number") because.push(`el flete real en ${formatCop(order.actualShipping)}`);
    if (typeof order.collectionCost === "number") {
      because.push(`el recaudo real en ${formatCop(order.collectionCost)}, en lugar de las comisiones estimadas`);
    }
    const why = because.length ? ` Con ${because.join(" y ")},` : "";
    return `Margen estimado ${formatCop(margin)}.${why} la utilidad de este pedido es ${formatCop(realized)}. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "entregado" && order.collected) {
    return `Margen estimado ${formatCop(margin)}. Cuenta como utilidad realizada. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "entregado") {
    return `Margen estimado ${formatCop(margin)}. La entrega ya está anotada. La utilidad realizada espera el cobro. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "pendiente_confirmacion") {
    return `Margen estimado ${formatCop(margin)}. Cuenta como estimado cuando el pedido esté confirmado y sin incidencia. No es utilidad realizada. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  return `Margen estimado ${formatCop(margin)}. La utilidad realizada espera la entrega y el cobro. El total guardado sigue en ${formatCop(order.total)}.`;
}

export function MotivoMessagePreview({
  order,
  next,
  canSave,
  status,
  lead = "Si guardas, el mensaje para el cliente queda así. El total guardado no cambia.",
}: {
  order: StoreOrder;
  next: string;
  canSave: boolean;
  status?: StoreOrder["status"];
  lead?: string;
}) {
  if (!canSave || !next) return null;
  const text = customerMessage({ ...order, customerReason: next, ...(status ? { status } : {}) });
  return (
    <p className="text-sm leading-5 text-ink">
      {lead}
      <span className="mt-1 block font-normal text-muted">{text}</span>
    </p>
  );
}
