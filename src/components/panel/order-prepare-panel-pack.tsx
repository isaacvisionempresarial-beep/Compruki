"use client";

import type { OrderPreparePack } from "@/server/agent-order-prepare";
import { OrderPreparePanelPackBody } from "@/components/panel/order-prepare-panel-pack-body";

export function OrderPreparePanelPack({
  pack,
  copied,
  onCopyHandoff,
}: {
  pack: OrderPreparePack;
  copied: "ok" | "fail" | null;
  onCopyHandoff: () => void;
}) {
  return (
    <div className="mt-2 space-y-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {pack.via === "openai" ? "OpenAI" : "plantilla"}
        {pack.costEstimateCop > 0 ? ` · costo est. ${pack.costEstimateCop} COP` : ""}
        {" · "}
        {pack.ready ? "sin bloqueos locales" : "con bloqueos"}
      </p>
      <OrderPreparePanelPackBody pack={pack} copied={copied} onCopyHandoff={onCopyHandoff} />
    </div>
  );
}
