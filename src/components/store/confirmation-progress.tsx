"use client";

import { STATUS_LABEL } from "@/lib/demo-data";
import {
  customerMissingReasonNote,
  customerProgressNote,
  customerSizeHoldNote,
  customerStatusNote,
  customerSteps,
  type CustomerOrder,
} from "@/lib/store-order";
import type { CustomerSizeChoice } from "@/components/store/confirmation-shared";

const STEP_WORD = { hecho: "Listo", ahora: "Ahora", despues: "Después" } as const;

export function nextStepCopy(order: CustomerOrder) {
  if (order.status === "pendiente_confirmacion") {
    return "Espera la confirmación de la tienda. Pagas al recibir. Nadie cobra en la tienda. El total guardado no cambió. Mientras tanto puedes corregir la entrega o la talla si falta.";
  }
  if (order.status === "confirmado" || order.status === "en_preparacion") {
    return "La tienda prepara el envío. Pagas al recibir. Nadie cobra en la tienda. El total guardado no cambió. Te escriben a este celular si hace falta algo.";
  }
  if (order.status === "en_transporte") {
    return "El pedido va en camino. Pagas al recibirlo. Nadie cobra en la tienda. El total guardado no cambió.";
  }
  if (order.status === "entregado") {
    return order.collected
      ? "Pedido entregado. La tienda anotó el cobro contra entrega. Nadie lo cobró en esta tienda. El total guardado no cambió."
      : "Pedido entregado. El cobro contra entrega todavía no está anotado. Nadie cobra en la tienda. El total guardado no cambió.";
  }
  if (order.status === "incidencia") {
    return "La tienda está resolviendo una incidencia. Mientras dure, no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
  }
  if (order.status === "devuelto") {
    return "El pedido fue marcado como devuelto. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
  }
  if (order.status === "cancelado") {
    return "Este pedido quedó cancelado. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
  }
  return "Consulta el avance abajo.";
}

export function deliveryFollowUp(status: CustomerOrder["status"], hasWhatsApp: boolean) {
  if (hasWhatsApp) {
    if (status === "confirmado" || status === "en_preparacion" || status === "en_transporte" || status === "incidencia") {
      return "Si hay que cambiar la dirección, la tienda te escribe a este celular. También puedes escribirle tú por WhatsApp: se abre a mano y Compruki no envía.";
    }
    return "Puedes escribirle a la tienda por WhatsApp. Se abre a mano: Compruki no envía el mensaje. El total guardado no cambia.";
  }
  if (status === "confirmado" || status === "en_preparacion" || status === "en_transporte" || status === "incidencia") {
    return "Si hay que cambiar la dirección, la tienda te escribe a este celular. No hay WhatsApp público configurado.";
  }
  return "No hay chat ni WhatsApp público configurado.";
}

export function OrderProgress({ order, sizes }: { order: CustomerOrder; sizes: CustomerSizeChoice[] }) {
  const steps = customerSteps(order.status);
  if (!steps) {
    const missing = customerMissingReasonNote(order);
    return (
      <section aria-label="Avance" className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Avance</p>
        <p className="mt-1.5 text-sm leading-5 text-muted">
          {customerStatusNote(order.status, order.customerReason, order.cancelledByCustomer, order.collected)}
        </p>
        {missing ? <p className="mt-1.5 text-sm leading-5 font-semibold">{missing}</p> : null}
      </section>
    );
  }
  const hold = order.status === "pendiente_confirmacion" ? customerSizeHoldNote(order.lines, sizes) : "";
  const note = customerProgressNote(order.status, order.collected);
  return (
    <section aria-label="Avance" className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Avance</p>
        <p className="text-[10px] font-bold tracking-[0.06em] text-accent-strong uppercase">{STATUS_LABEL[order.status]}</p>
      </div>
      <ol className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-5">
        {steps.map((step) => (
          <li
            key={step.label}
            className={`rounded-[10px] border px-2 py-1.5 text-center ${
              step.state === "ahora"
                ? "border-accent/40 bg-accent/10"
                : step.state === "hecho"
                  ? "border-line bg-canvas"
                  : "border-transparent bg-subtle/60"
            }`}
            aria-current={step.state === "ahora" ? "step" : undefined}
          >
            <span className={`block text-[10px] font-bold tracking-[0.06em] uppercase ${step.state === "despues" ? "text-muted" : "text-accent-strong"}`}>
              {STEP_WORD[step.state]}
            </span>
            <span className={`mt-0.5 block text-xs leading-4 ${step.state === "despues" ? "text-muted" : "font-semibold"}`}>
              {step.label}
            </span>
          </li>
        ))}
      </ol>
      {hold ? <p className="mt-2 text-sm leading-5 font-semibold">{hold}</p> : null}
      {note ? <p className="mt-2 text-xs leading-5 text-muted">{note}</p> : null}
    </section>
  );
}
