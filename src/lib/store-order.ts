/** Tipos canónicos de pedido y barrel de re-exports del dominio order-*. */
export type { OrderEvent, OrderLine, StoreOrder } from "@/lib/store-order-types";
export * from "@/lib/store-order-exports-core";
export * from "@/lib/store-order-exports-billing";
export * from "@/lib/store-order-exports-fulfillment";
export * from "@/lib/store-order-exports-dropi-gates";
