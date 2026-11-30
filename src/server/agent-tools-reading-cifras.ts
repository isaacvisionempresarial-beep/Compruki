import { formatCop } from "@/lib/format";
import type {
  MarginBreakdown,
  OrderFinancials,
  ProductScenarios,
} from "@/server/agent-tools-margin";
import type { AnalystReading } from "@/server/agent-tools-reading-types";

/** Lectura determinista a partir de cifras locales. Sin OpenAI. */
export function buildCifrasReading(
  margins: MarginBreakdown[],
  scenarios: ProductScenarios[],
  orders: OrderFinancials,
  focusSku = "",
): AnalystReading {
  const bullets: string[] = [];
  const focus = focusSku.trim().toUpperCase();
  const row = focus ? margins.find((item) => item.sku === focus) : null;
  const scenario = focus ? scenarios.find((item) => item.sku === focus) : null;

  if (focus && !row) {
    bullets.push(`SKU ${focus} no está en el catálogo local.`);
  } else if (row) {
    bullets.push(
      `${row.sku}: margen estimado ${formatCop(row.margin)} sobre precio de ficha ${formatCop(row.price)}. No es dinero cobrado.`,
    );
    const down = scenario?.scenarios[0];
    const up = scenario?.scenarios[2];
    if (down && up) {
      bullets.push(
        `Escenarios ±10 %: ${formatCop(down.margin)} / ${formatCop(up.margin)}. Lectura: no guarda el precio ni es utilidad realizada.`,
      );
    }
  } else {
    const positive = margins.filter((item) => item.margin > 0).length;
    bullets.push(
      `Catálogo: ${margins.length} productos; ${positive} con margen estimado positivo de la ficha. No es dinero cobrado.`,
    );
    const weak = [...margins].sort((a, b) => a.margin - b.margin).slice(0, 2);
    if (weak[0]) {
      bullets.push(
        `Menor margen estimado en ficha: ${weak.map((item) => `${item.sku} ${formatCop(item.margin)}`).join(" · ")}. Solo lectura.`,
      );
    }
  }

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