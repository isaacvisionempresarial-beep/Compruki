import { cx } from "@/lib/cx";
import { capabilityGrid } from "@/components/panel/connections-screen-shared";

const labelCls = "mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden";

export function ConnectionsBlockedPanelRow({ label, detail }: { label: string; detail: string }) {
  return (
    <li className={cx("grid items-start gap-2 px-3 py-2 text-sm md:gap-4", capabilityGrid)}>
      <span>
        <span className={labelCls}>Consulta</span>
        <span className="font-semibold">{label}</span>
      </span>
      <span>
        <span className={labelCls}>Estado</span>
        <span className="font-semibold text-warning">Bloqueada</span>
      </span>
      <span className="text-muted">
        <span className={labelCls}>Detalle</span>
        {detail}
      </span>
    </li>
  );
}