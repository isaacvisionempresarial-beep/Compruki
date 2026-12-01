"use client";

import { useState } from "react";
import { dropiCopyHint, dropiHandoffText, type StoreOrder } from "@/lib/store-order";

export function DropiCopy({ order }: { order: StoreOrder }) {
  const text = dropiHandoffText(order);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  function copy() {
    const node = document.getElementById(`dropi-texto-${order.id}`);
    if (!(node instanceof HTMLTextAreaElement)) return;
    node.focus();
    node.select();
    let copiedByCommand = false;
    try {
      copiedByCommand = document.execCommand("copy");
    } catch {
      copiedByCommand = false;
    }
    if (copiedByCommand) {
      setCopied("ok");
      return;
    }
    void navigator.clipboard.writeText(text).then(
      () => setCopied("ok"),
      () => setCopied("fail"),
    );
  }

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
          onClick={copy}
        >
          {copied === "ok" ? "Datos copiados" : "Copiar datos"}
        </button>
      </nav>
      {copied === "ok" ? (
        <p role="status" className="text-sm text-accent-strong">
          Listo para pegarlo en Dropi. Dropi no está conectado: desde aquí no se crea el pedido ni cambia el total guardado.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          No se pudo copiar. El texto queda seleccionado para copiarlo a mano. No cobra. El total guardado no cambia.
        </p>
      ) : null}
    </div>
  );
}
