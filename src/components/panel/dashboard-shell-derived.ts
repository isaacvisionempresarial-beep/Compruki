import { useState } from "react";
import { type Period } from "@/lib/demo-data";
import { type CloseBasis } from "@/lib/store-order";
import { useDashboardData } from "@/components/panel/use-dashboard-data";
import type { DashboardProps } from "@/components/panel/dashboard-screen-props";
import { usePanelQuery } from "@/components/panel/panel-shell";

export function useDashboardShellData(props: DashboardProps) {
  const {
    storeOrders,
    sizeGuides,
    priceGuides = [],
    costGuides = [],
    today,
    canManageOrderMoney = false,
  } = props;
  const [storePeriod, setStorePeriod] = useState<Period>("7d");
  const [basis, setBasis] = useState<CloseBasis>("creados");
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const data = useDashboardData({
    storeOrders,
    sizeGuides,
    priceGuides,
    costGuides,
    today,
    storePeriod,
    basis,
    query,
    canManageOrderMoney,
  });
  return { storePeriod, setStorePeriod, basis, setBasis, data, canManageOrderMoney };
}