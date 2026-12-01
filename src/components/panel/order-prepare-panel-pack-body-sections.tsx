import { OrderPreparePanelPackBodyTools } from "@/components/panel/order-prepare-panel-pack-body-tools";
import type { OrderPreparePanelPackBodyProps as Props } from "@/components/panel/order-prepare-panel-pack-body-props";

export { OrderPreparePanelPackBodyTools } from "@/components/panel/order-prepare-panel-pack-body-tools";

export function OrderPreparePanelPackBodyText({ pack }: Pick<Props, "pack">) {
  return (
    <>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Checklist</p>
        <ul className="mt-1 space-y-1.5 text-sm text-muted">{pack.checklist.map((line) => <li key={line}>{line}</li>)}</ul>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Texto para sync</p>
        <pre className="mt-1 max-h-48 overflow-auto whitespace-pre-wrap rounded-[8px] border border-line bg-card px-2 py-1.5 text-xs leading-5 text-ink">{pack.handoffText}</pre>
      </div>
    </>
  );
}
