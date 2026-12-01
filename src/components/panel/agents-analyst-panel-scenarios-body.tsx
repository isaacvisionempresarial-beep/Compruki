import { formatCop } from "@/lib/format";
import { pct } from "@/components/panel/agents-screen-shared";
import type { AgentsAnalystPanelScenariosBodyProps } from "@/components/panel/agents-analyst-panel-scenarios-body-props";

export function AgentsAnalystPanelScenariosBody({ scenarios }: AgentsAnalystPanelScenariosBodyProps) {
  return (
    <div className="mt-2 overflow-x-auto rounded-[14px] border border-line bg-card">
      <table className="min-w-full text-left text-sm">
        <caption className="sr-only">Margen estimado por producto</caption>
        <thead className="border-b border-line text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
          <tr>
            <th className="px-3 py-2">Producto</th>
            <th className="px-3 py-2">Precio ficha</th>
            <th className="px-3 py-2">Margen est.</th>
            <th className="px-3 py-2">−10 %</th>
            <th className="px-3 py-2">+10 %</th>
          </tr>
        </thead>
        <tbody>
          {scenarios.map((row) => {
            const down = row.scenarios[0];
            const up = row.scenarios[2];
            return (
              <tr key={row.sku} className="border-b border-line last:border-0">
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
                <td className="px-3 py-2 whitespace-nowrap text-muted">
                  {down ? formatCop(down.margin) : "—"}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-muted">{up ? formatCop(up.margin) : "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}