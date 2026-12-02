import type { DashboardViewProps } from "@/components/panel/dashboard-view-props";

export function dashboardViewMainProps(props: DashboardViewProps) {
  return {
    storeOrders: props.storeOrders, sizeGuides: props.sizeGuides, priceGuides: props.priceGuides ?? [], costGuides: props.costGuides ?? [],
    canManageOrderMoney: props.canManageOrderMoney ?? false, canApproveCatalog: props.canApproveCatalog ?? false,
    agentPendingSummary: props.agentPendingSummary ?? null, agentHome: props.agentHome ?? null, opsCards: props.opsCards,
    storePeriod: props.storePeriod, basis: props.basis, onPeriodChange: props.onPeriodChange, onBasisChange: props.onBasisChange, data: props.data,
  };
}
