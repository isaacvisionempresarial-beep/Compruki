import { formatCop } from "@/lib/format";
import { pct } from "@/components/panel/agents-screen-shared";
import type { AgentsAnalystPanelScenariosBodyProps } from "@/components/panel/agents-analyst-panel-scenarios-body-props";

export function AgentsAnalystPanelScenariosRow({
  row,
}: {
  row: AgentsAnalystPanelScenariosBodyProps["scenarios"][number];
}) {
  const down = row.scenarios[0];
  const up = row.scenarios[2];
  return (
    <tr className="border-b border-line last:border-0">
      <td className="px-3 py-2">
        <span className="font-semibold">{row.title}</span>
        <span className="mt-0.5 block text-xs text-muted">{row.sku}</span>
      </td>
      <td className="px-3 py-2 whitespace-nowrap">{formatCop(row.base.price)}</td>
      <td className="px-3 py-2 whitespace-nowrap">
        {formatCop(row.base.margin)}
        {row.base.marginRate !== null ? (
          <span className="mt-0.5 block text-xs text-muted">{pct(row.base.marginRate)}</span>
        ) : null}
      </td>
      <td className="px-3 py-2 whitespace-nowrap text-muted">{down ? formatCop(down.margin) : "—"}</td>
      <td className="px-3 py-2 whitespace-nowrap text-muted">{up ? formatCop(up.margin) : "—"}</td>
    </tr>
  );
}
