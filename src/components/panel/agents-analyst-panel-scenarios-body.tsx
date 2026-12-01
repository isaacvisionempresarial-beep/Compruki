import { AgentsAnalystPanelScenariosRow } from "@/components/panel/agents-analyst-panel-scenarios-row";
import type { AgentsAnalystPanelScenariosBodyProps } from "@/components/panel/agents-analyst-panel-scenarios-body-props";

export function AgentsAnalystPanelScenariosBody({ scenarios }: AgentsAnalystPanelScenariosBodyProps) {
  return (
    <div className="mt-2 overflow-x-auto rounded-[14px] border border-line bg-card">
      <table className="min-w-full text-left text-sm">
        <caption className="sr-only">Margen estimado por producto</caption>
        <thead className="border-b border-line text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
          <tr>{["Producto", "Precio ficha", "Margen est.", "−10 %", "+10 %"].map((label) => <th key={label} className="px-3 py-2">{label}</th>)}</tr>
        </thead>
        <tbody>
          {scenarios.map((row) => <AgentsAnalystPanelScenariosRow key={row.sku} row={row} />)}
        </tbody>
      </table>
    </div>
  );
}
