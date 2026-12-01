import type { CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";
import type { OpsSnapshot } from "@/server/ops-snapshot";
import type { AgentHomeBriefView, AgentPendingSummary } from "@/components/panel/dashboard-shared";

export type DashboardProps = {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  today: string;
  greetingName: string;
  canManageOrderMoney?: boolean;
  canApproveCatalog?: boolean;
  agentPendingCount?: number;
  agentPendingSummary?: AgentPendingSummary | null;
  agentHome?: AgentHomeBriefView | null;
  ops?: OpsSnapshot | null;
  /** Sin whatsapp_manage las tarjetas CRM van a Clientes, no a Inbox. */
  canOpenInbox?: boolean;
};