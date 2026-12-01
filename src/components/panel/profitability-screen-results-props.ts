import type { Period } from "@/lib/demo-data";
import type { CloseBasis, StoreOrder } from "@/lib/store-order";
import type { useProfitabilityScreenData } from "@/components/panel/use-profitability-screen-data";

export type ProfitabilityData = ReturnType<typeof useProfitabilityScreenData>;

export type ProfitabilityScreenResultsProps = {
  storePeriod: Period;
  basis: CloseBasis;
  onBasisChange: (basis: CloseBasis) => void;
  onPeriodChange: (period: Period) => void;
  data: ProfitabilityData;
  orders: StoreOrder[];
  canManageOrderMoney: boolean;
};