"use client";

import type { OrderPreparePack } from "@/server/agent-order-prepare";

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
      {pack.blockers.length > 0 ? (
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-warning uppercase">Bloqueos</p>
          <ul className="mt-1 space-y-1 text-sm text-warning">
            {pack.blockers.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Checklist</p>
        <ul className="mt-1 space-y-1.5 text-sm text-muted">
          {pack.checklist.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Texto para sync</p>
        <pre className="mt-1 max-h-48 overflow-auto whitespace-pre-wrap rounded-[8px] border border-line bg-card px-2 py-1.5 text-xs leading-5 text-ink">
          {pack.handoffText}
        </pre>
      </div>
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          title="Copiarlo no crea el pedido en el proveedor."
          onClick={onCopyHandoff}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {copied === "ok" ? "Texto copiado" : "Copiar texto"}
        </button>
      </nav>
      {copied === "ok" ? (
        <p role="status" className="text-xs text-accent-strong">
          Listo para pegarlo a mano. Desde aquí no se crea el pedido afuera.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="text-xs text-danger">
          No se pudo copiar.
        </p>
      ) : null}
    </div>
  );
}