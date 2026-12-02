"use client";

import Link from "next/link";

const linkCls = "inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle";
const copyCls = "inline-flex h-9 items-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark";

export function AttentionSheetQueueRowActions({ href, copied, onCopy }: { href: string; copied: boolean; onCopy: () => void }) {
  return (
    <div className="flex shrink-0 flex-wrap gap-2">
      <Link href={href} className={linkCls}>Abrir</Link>
      <button type="button" title="Copia solo este pedido. No envía ni crea Dropi." className={copyCls} onClick={onCopy}>
        {copied ? "Copiado" : "Copiar este"}
      </button>
    </div>
  );
}
