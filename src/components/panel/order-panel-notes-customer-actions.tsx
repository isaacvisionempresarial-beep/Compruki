"use client";

import { CustomerNoteStatus } from "@/components/panel/order-panel-notes-customer-actions-status";

export function CustomerNoteActions({
  orderNumber,
  href,
  copied,
  onCopy,
}: {
  orderNumber: string;
  href: string | null;
  copied: "ok" | "fail" | null;
  onCopy: () => void;
}) {
  return (
    <>
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          aria-label={`Copiar mensaje de ${orderNumber}`}
          onClick={onCopy}
        >
          {copied === "ok" ? "Mensaje copiado" : "Copiar mensaje"}
        </button>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            title="Abrirlo no envía el mensaje. El total guardado no cambia."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir en WhatsApp
          </a>
        ) : null}
      </nav>
      <CustomerNoteStatus copied={copied} />
    </>
  );
}
