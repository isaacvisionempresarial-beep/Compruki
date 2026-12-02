import { CloseBasisControl } from "@/components/panel/period-control";
import { type CloseBasis } from "@/lib/store-order";

export function ProfitabilityFiltersBasis({ basis, onBasisChange }: { basis: CloseBasis; onBasisChange: (basis: CloseBasis) => void }) {
  return (
    <div className="flex min-w-0 flex-col">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fecha</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">Creados mira cuándo entró el pedido. Movidos incluye uno viejo si cambió en el período.</p>
      <div className="mt-3 sm:mt-auto sm:pt-3"><CloseBasisControl basis={basis} onChange={onBasisChange} name="base-resultados" wide /></div>
    </div>
  );
}
