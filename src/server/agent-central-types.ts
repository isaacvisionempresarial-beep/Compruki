export type RoutedAgent =
  | "AG-01"
  | "AG-02"
  | "AG-03"
  | "AG-04"
  | "AG-05"
  | "AG-06"
  | "AG-07"
  | "AG-11";

export type { PendingApproval } from "@/server/agent-central-pending-types";
import type { PendingApproval } from "@/server/agent-central-pending-types";

export type CentralRouteVia = "openai" | "reglas";

export type CentralRouteResult = {
  intent: string;
  openaiUsed: boolean;
  via: CentralRouteVia;
  costEstimateCop: number;
  agents: RoutedAgent[];
  summary: string[];
  pending: PendingApproval[];
  explorerCount: number;
  marginNote: string | null;
  draftChannels: string[];
  suggestedLinks: Array<{ label: string; href: string }>;
};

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

export {
  clearCentralRoutePreviewCache,
  getRememberedCentralRoute,
  rememberCentralRoute,
} from "@/server/agent-central-route-cache";
export { AGENT_LABEL, authorLine } from "@/server/agent-central-labels";
