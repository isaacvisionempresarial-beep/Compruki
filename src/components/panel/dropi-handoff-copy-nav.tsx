"use client";

import type { StoreOrder } from "@/lib/store-order";
import { copyDropiHandoffText } from "@/components/panel/dropi-handoff-copy-derived";

export function DropiCopyNav({ order, copied, setCopied }: {
  order: StoreOrder;
  copied: "ok" | "fail" | null;
  setCopied: (value: "ok" | "fail" | null) => void;
}) {
  return (
    <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
      <button type="button" className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle" aria-label={`Copiar datos de ${order.number}`} onClick={() => copyDropiHandoffText(order, () => setCopied("ok"), () => setCopied("fail"))}>
        {copied === "ok" ? "Datos copiados" : "Copiar datos"}
      </button>
    </nav>
  );
}
