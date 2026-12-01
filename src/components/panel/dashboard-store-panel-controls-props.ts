import { type Period } from "@/lib/demo-data";
import { type CloseBasis } from "@/lib/store-order";

export type DashboardStorePanelControlsProps = {
  storePeriod: Period;
  basis: CloseBasis;
  onPeriodChange: (period: Period) => void;
  onBasisChange: (basis: CloseBasis) => void;
};