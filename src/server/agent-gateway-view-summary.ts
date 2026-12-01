import type { AgentCenterView } from "@/server/agent-gateway-types";
import type { listProducts } from "@/server/catalog-store";
import type { listOrders } from "@/server/order-store";

export function summarizeStore(products: Awaited<ReturnType<typeof listProducts>>, orders: Awaited<ReturnType<typeof listOrders>>): AgentCenterView["storeSummary"] {
  return {
    publishedProducts: products.filter((product) => product.published).length, availableProducts: products.filter((product) => product.published && product.available).length,
    openOrders: orders.filter((order) => !["entregado", "cancelado", "devuelto"].includes(order.status)).length, pendingConfirmation: orders.filter((order) => order.status === "pendiente_confirmacion").length,
  };
}
