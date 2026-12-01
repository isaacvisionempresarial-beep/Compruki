import type { MarginBreakdown, OrderFinancials, ProductScenarios } from "@/server/agent-tools-margin";
import { rememberAnalystReading } from "@/server/agent-tools-reading-cache";
import { parseOpenAIAnalystReading } from "@/server/agent-tools-reading-parse";
import type { AnalystReading } from "@/server/agent-tools-reading-types";

export async function generateAnalystReadingWithOpenAI(input: {
  focus: string;
  margins: MarginBreakdown[];
  scenarios: ProductScenarios[];
  orders: OrderFinancials;
  cifras: AnalystReading;
}): Promise<AnalystReading> {
  const { focus, margins, scenarios, orders, cifras } = input;
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    rememberAnalystReading(cifras);
    return cifras;
  }

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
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

    const completion = await chatJsonCompletion({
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
      maxTokens: 400,
    });

    if (!completion.ok) {
      rememberAnalystReading(cifras);
      return cifras;
    }

    const bullets = parseOpenAIAnalystReading(completion.text);
    if (!bullets) {
      rememberAnalystReading(cifras);
      return cifras;
    }

    const reading: AnalystReading = {
      focusSku: focus,
      bullets,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
    rememberAnalystReading(reading);
    return reading;
  } catch {
    rememberAnalystReading(cifras);
    return cifras;
  }
}
