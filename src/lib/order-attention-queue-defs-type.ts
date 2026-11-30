import type { AttentionOrder } from "@/lib/order-attention-types";

export type AttentionQueueDef<T extends AttentionOrder> = {
  id: string;
  title: string;
  hint: string;
  short: string;
  cta: string;
  match: (order: T) => boolean;
  note: (order: T) => string;
};