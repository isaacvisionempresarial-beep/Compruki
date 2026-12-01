"use client";

import Link from "next/link";
import { createFollowupAction } from "@/server/followup-actions";

export function OrderCrmPanelForm({
  orderNumber,
  customerName,
  phone,
  waHref,
}: {
  orderNumber: string;
  customerName: string;
  phone: string;
  waHref: string | null;
}) {
  return (
    <form action={createFollowupAction} className="mt-2 space-y-2">
      <input type="hidden" name="from" value="pedido" />
      <input type="hidden" name="orderNumber" value={orderNumber} />
      <input type="hidden" name="customerName" value={customerName} />
      <input type="hidden" name="phone" value={phone} />
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Nota</span>
        <input
          name="note"
          required
          maxLength={400}
          title="Escribirla no envía."
          placeholder="Ej. Confirmar dirección / avisar estado"
          className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none"
        />
      </label>
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="Guardarlo no envía WhatsApp."
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft"
        >
          Crear seguimiento
        </button>
        <Link
          href="/panel/clientes"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Ver clientes
        </Link>
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Abre WhatsApp. Compruki no envía."
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir WhatsApp
          </a>
        ) : null}
      </nav>
    </form>
  );
}
