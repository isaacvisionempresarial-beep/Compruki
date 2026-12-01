import { DROPI_CAPABILITIES, blockedDropiAnswer } from "@/lib/dropi-provider";
import { cx } from "@/lib/cx";
import { capabilityGrid } from "@/components/panel/connections-screen-shared";
import { ConnectionsBlockedPanelRow } from "@/components/panel/connections-blocked-panel-row";

const headCls =
  "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid";

export function ConnectionsBlockedPanelBody() {
  return (
    <div className="mt-3 overflow-hidden rounded-[10px] border border-line">
      <div className={cx(headCls, capabilityGrid)}>
        <span>Consulta</span>
        <span>Estado</span>
        <span>Detalle</span>
      </div>
      <ul className="divide-y divide-line">
        {DROPI_CAPABILITIES.map((item) => (
          <ConnectionsBlockedPanelRow key={item.id} label={item.label} detail={blockedDropiAnswer(item.id).detail} />
        ))}
      </ul>
    </div>
  );
}