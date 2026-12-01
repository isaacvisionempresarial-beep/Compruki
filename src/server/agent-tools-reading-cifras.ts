import { formatCop } from "@/lib/format";
import type {
  MarginBreakdown,
  OrderFinancials,
  ProductScenarios,
} from "@/server/agent-tools-margin";
import type { AnalystReading } from "@/server/agent-tools-reading-types";
import { cifrasFocusBullets } from "@/server/agent-tools-reading-cifras-focus";

/** Lectura determinista a partir de cifras locales. Sin OpenAI. */
export function buildCifrasReading(
  margins: MarginBreakdown[],
  scenarios: ProductScenarios[],
  orders: OrderFinancials,
  focusSku = "",
): AnalystReading {
  const focus = focusSku.trim().toUpperCase();
  const bullets = cifrasFocusBullets(margins, scenarios, focus);
  bullets.push(
    `Pedidos: margen estimado ${formatCop(orders.estimatedMargin)} en ${orders.orderCount} pedido${orders.orderCount === 1 ? "" : "s"}${
      orders.missingCostLines > 0 ? ` · ${orders.missingCostLines} línea(s) sin costo` : ""
    }. No es utilidad realizada.`,
  );

  return {
    focusSku: focus,
    bullets,
    via: "cifras",
    costEstimateCop: 0,
  };
}
