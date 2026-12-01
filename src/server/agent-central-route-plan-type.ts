import type { CentralRouteVia } from "@/server/agent-central-types";

export type RoutePlan = {
  wantsExplore: boolean;
  wantsMargin: boolean;
  wantsContent: boolean;
  wantsInbox: boolean;
  wantsCrm: boolean;
  wantsOrders: boolean;
  wantsQuestions: boolean;
  sku: string;
  orderNumber: string;
  focus: string;
  via: CentralRouteVia;
  costEstimateCop: number;
};
