import type {
  AgentHomeBriefView,
  AgentPendingSummary,
  DashboardOpsCard,
} from "@/components/panel/dashboard-shared";
import type { DashboardProps } from "@/components/panel/dashboard-screen-props";
import type { useDashboardData } from "@/components/panel/use-dashboard-data";
import type { Period } from "@/lib/demo-data";
import type { CloseBasis } from "@/lib/store-order";

type DashboardData = ReturnType<typeof useDashboardData>;

export type DashboardViewProps = DashboardProps & {
  opsCards: DashboardOpsCard[];
  storePeriod: Period;
  basis: CloseBasis;
  onPeriodChange: (period: Period) => void;
  onBasisChange: (basis: CloseBasis) => void;
  data: DashboardData;
  agentPendingSummary: AgentPendingSummary | null;
  agentHome: AgentHomeBriefView | null;
};
