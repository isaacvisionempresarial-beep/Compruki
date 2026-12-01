import type { OrderReading } from "@/server/agent-order-reading";

export type OrderReadingPanelProps = {
  orderNumber: string;
  reading?: OrderReading | null;
  policyError?: string | null;
  enabled?: boolean;
};