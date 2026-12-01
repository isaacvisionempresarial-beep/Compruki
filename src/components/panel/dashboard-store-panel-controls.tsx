"use client";

import { DashboardStorePanelControlsGrid } from "@/components/panel/dashboard-store-panel-controls-grid";
import { DashboardStorePanelControlsHeader } from "@/components/panel/dashboard-store-panel-controls-header";
import type { DashboardStorePanelControlsProps } from "@/components/panel/dashboard-store-panel-controls-props";

export function DashboardStorePanelControls(props: DashboardStorePanelControlsProps) {
  return (
    <>
      <DashboardStorePanelControlsHeader storePeriod={props.storePeriod} basis={props.basis} />
      <DashboardStorePanelControlsGrid {...props} />
    </>
  );
}
