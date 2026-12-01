import type { OrderPreparePack } from "@/server/agent-order-prepare";

export type OrderPreparePanelProps = {
  orderNumber: string;
  pack?: OrderPreparePack | null;
  policyError?: string | null;
  enabled?: boolean;
};