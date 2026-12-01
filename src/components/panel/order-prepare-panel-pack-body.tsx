import { OrderPreparePanelPackBodyBlockers } from "@/components/panel/order-prepare-panel-pack-body-blockers";
import { OrderPreparePanelPackBodyCopyStatus } from "@/components/panel/order-prepare-panel-pack-body-copy-status";
import type { OrderPreparePanelPackBodyProps } from "@/components/panel/order-prepare-panel-pack-body-props";

export function OrderPreparePanelPackBody({
  pack,
  copied,
  onCopyHandoff,
}: OrderPreparePanelPackBodyProps) {
  return (
    <>
      <OrderPreparePanelPackBodyBlockers pack={pack} />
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
      <OrderPreparePanelPackBodyCopyStatus copied={copied} />
    </>
  );
}