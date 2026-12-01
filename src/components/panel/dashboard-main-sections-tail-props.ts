import type { DashboardMainSectionsProps } from "@/components/panel/dashboard-main-sections-types";

export type DashboardMainSectionsTailProps = Pick<
  DashboardMainSectionsProps,
  | "storeOrders"
  | "sizeGuides"
  | "priceGuides"
  | "costGuides"
  | "canManageOrderMoney"
  | "storePeriod"
  | "basis"
  | "data"
>;