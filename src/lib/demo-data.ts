/** Tipos, constantes y helpers de pedidos de muestra. */

export {
  PERIODS,
  REFERENCE_DATE,
  REFERENCE_LABEL,
  STATUS_LABEL,
  STATUS_SEQUENCE,
  type OrderStatus,
  type Period,
} from "@/lib/demo-data-constants";

export {
  ORDERS,
  countByStatus,
  daysBeforeReference,
  estimatedMargin,
  orderWhen,
  ordersInPeriod,
  productCost,
  relativeDay,
  saleTotal,
  salesNote,
  summarize,
  type DemoOrder,
} from "@/lib/demo-data-orders";
