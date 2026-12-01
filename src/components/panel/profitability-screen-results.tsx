import type { CatalogProduct } from "@/lib/catalog";
import { closePhrase, type CloseBasis, type StoreOrder } from "@/lib/store-order";
import { type Period } from "@/lib/demo-data";
import { ProfitabilityFilters } from "@/components/panel/profitability-filters";
import { ProfitabilityResultsPanel } from "@/components/panel/profitability-results-panel";
import type { useProfitabilityScreenData } from "@/components/panel/use-profitability-screen-data";

type ProfitabilityData = ReturnType<typeof useProfitabilityScreenData>;

export function ProfitabilityScreenResults({
  storePeriod,
  basis,
  onBasisChange,
  onPeriodChange,
  data,
  orders,
  canManageOrderMoney,
}: {
  storePeriod: Period;
  basis: CloseBasis;
  onBasisChange: (basis: CloseBasis) => void;
  onPeriodChange: (period: Period) => void;
  data: ProfitabilityData;
  orders: StoreOrder[];
  canManageOrderMoney: boolean;
}) {
  return (
    <section className="mt-5" aria-labelledby="resultados-reales">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuenta</p>
      <h2 id="resultados-reales" className="mt-0.5 text-base font-bold">Qué dejaron los pedidos</h2>
      <p className="mt-0.5 max-w-2xl text-xs leading-5 text-muted">
        Cifras de {closePhrase(storePeriod, basis)}. Entran confirmados y devoluciones. Devuelto es el total guardado, no el margen. La muestra no entra.
        {basis === "movidos" ? " El total guardado es el del pedido, no lo cobrado en ese día." : ""}
      </p>
      <ProfitabilityFilters
        basis={basis}
        storePeriod={storePeriod}
        onBasisChange={onBasisChange}
        onPeriodChange={onPeriodChange}
      />
      <ProfitabilityResultsPanel
        results={data.results}
        visible={data.visible}
        wider={data.wider}
        storePeriod={storePeriod}
        basis={basis}
        spanOrders={data.spanOrders}
        orders={orders}
        guides={data.guides}
        priceGuides={data.priceGuides}
        costGuides={data.costGuides}
        holds={data.holds}
        periodShift={data.periodShift}
        canManageOrderMoney={canManageOrderMoney}
      />
    </section>
  );
}
