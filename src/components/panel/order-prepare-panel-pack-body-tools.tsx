import type { OrderPreparePanelPackBodyProps as Props } from "@/components/panel/order-prepare-panel-pack-body-props";

export function OrderPreparePanelPackBodyTools({ copied, onCopyHandoff }: Pick<Props, "copied" | "onCopyHandoff">) {
  return (
    <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <button type="button" title="Copiarlo no crea el pedido en el proveedor." onClick={onCopyHandoff} className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle">{copied === "ok" ? "Texto copiado" : "Copiar texto"}</button>
    </nav>
  );
}
