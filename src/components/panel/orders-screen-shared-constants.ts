import type { OrderSpan } from "@/lib/store-order";

export const orderGrid = "md:grid-cols-[6.75rem_minmax(0,1.5fr)_8.75rem_12.5rem_4.25rem]";
export const queueGrid = "md:grid-cols-[6.5rem_minmax(0,1.1fr)_minmax(0,1.35fr)_minmax(8.75rem,auto)]";

export const ORDER_SPANS: Array<{ id: OrderSpan; label: string }> = [
  { id: "todo", label: "Todo" },
  { id: "hoy", label: "Hoy" },
  { id: "7d", label: "7 días" },
  { id: "30d", label: "30 días" },
];