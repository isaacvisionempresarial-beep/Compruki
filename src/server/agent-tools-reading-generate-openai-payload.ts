import type { MarginBreakdown, OrderFinancials, ProductScenarios } from "@/server/agent-tools-margin";

export function buildAnalystOpenAIPayload(input: {
  focus: string;
  margins: MarginBreakdown[];
  scenarios: ProductScenarios[];
  orders: OrderFinancials;
}) {
  const { focus, margins, scenarios, orders } = input;
  const productPayload = (focus ? margins : margins.slice(0, 8)).map((row) => ({
    sku: row.sku,
    title: row.title,
    price: row.price,
    margin: row.margin,
    marginRate: row.marginRate,
    published: row.published,
  }));
  const scenarioPayload = (focus ? scenarios : scenarios.slice(0, 8)).map((row) => ({
    sku: row.sku,
    downMargin: row.scenarios[0]?.margin ?? null,
    upMargin: row.scenarios[2]?.margin ?? null,
  }));

  const system = [
    "Eres el Analista de rentabilidad de COMPRUKI (panel dueño, Colombia).",
    "Devuelve SOLO JSON: {bullets: string[]} con 2 a 3 frases cortas.",
    "Usa únicamente las cifras del usuario. No inventes ventas, stock ni costos.",
    "Recuerda que es lectura: no es dinero cobrado ni utilidad realizada; Calcular no guarda precios.",
    "No menciones Dropi, OpenAI ni proveedores. Español colombiano claro.",
  ].join(" ");

  return {
    system,
    user: JSON.stringify({
      focusSku: focus || null,
      products: productPayload,
      scenarios: scenarioPayload,
      orders: {
        orderCount: orders.orderCount,
        revenue: orders.revenue,
        estimatedMargin: orders.estimatedMargin,
        missingCostLines: orders.missingCostLines,
      },
    }),
  };
}
