import type { OrderPreparePack } from "@/server/agent-order-prepare";

export type OrderPreparePanelPackBodyProps = {
  pack: OrderPreparePack;
  copied: "ok" | "fail" | null;
  onCopyHandoff: () => void;
};