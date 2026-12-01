"use client";

import { useState } from "react";
import { dropiCopyHint, dropiHandoffText, type StoreOrder } from "@/lib/store-order";
import { DropiCopyStatus } from "@/components/panel/dropi-handoff-copy-status";
import { copyDropiHandoffText } from "@/components/panel/dropi-handoff-copy-derived";

export function DropiCopy({ order }: { order: StoreOrder }) {
  const text = dropiHandoffText(order);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  return (
    <div className="mt-3 grid gap-3">
      <label className="text-sm font-semibold" htmlFor={`dropi-texto-${order.id}`}>
        Texto para cargarlo a mano
        <textarea
          id={`dropi-texto-${order.id}`}
          title="Leerlo no envía el pedido ni cobra. El total guardado no cambia."
          readOnly
          rows={12}
          value={text}
          className="mt-1 min-h-48 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block font-normal leading-5 text-muted">{dropiCopyHint(order)}</span>
      </label>
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          aria-label={`Copiar datos de ${order.number}`}
          onClick={() =>
            copyDropiHandoffText(order, () => setCopied("ok"), () => setCopied("fail"))
          }
        >
          {copied === "ok" ? "Datos copiados" : "Copiar datos"}
        </button>
      </nav>
      <DropiCopyStatus copied={copied} />
    </div>
  );
}