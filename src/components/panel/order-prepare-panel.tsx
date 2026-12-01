"use client";

import { useState } from "react";
import type { OrderPreparePack } from "@/server/agent-order-prepare";
import { OrderPreparePanelForm } from "@/components/panel/order-prepare-panel-form";
import { OrderPreparePanelPack } from "@/components/panel/order-prepare-panel-pack";

export function OrderPreparePanel({
  orderNumber,
  pack = null,
  policyError = null,
  enabled = true,
}: {
  orderNumber: string;
  pack?: OrderPreparePack | null;
  policyError?: string | null;
  enabled?: boolean;
}) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  async function copyHandoff() {
    if (!pack?.handoffText) return;
    try {
      await navigator.clipboard.writeText(pack.handoffText);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-preparar">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Preparación</p>
      <h2 id="pedido-preparar" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        AG-06 · preparar envío
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Checklist y texto para sync a mano (OpenAI o plantilla). No cambia el estado ni crea el pedido en el proveedor.
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          AG-06 está apagado. Actívalo en Presupuesto y activación (Centro de agentes).
        </p>
      ) : null}
      {policyError ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {policyError}
        </p>
      ) : null}
      <OrderPreparePanelForm orderNumber={orderNumber} enabled={enabled} />
      {pack ? <OrderPreparePanelPack pack={pack} copied={copied} onCopyHandoff={copyHandoff} /> : null}
    </section>
  );
}
