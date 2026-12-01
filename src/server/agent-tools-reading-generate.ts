import {
  calculateMargin,
  comparePriceScenarios,
  getOrderFinancials,
} from "@/server/agent-tools-margin";
import { rememberAnalystReading } from "@/server/agent-tools-reading-cache";
import { buildCifrasReading } from "@/server/agent-tools-reading-cifras";
import type { AnalystReading } from "@/server/agent-tools-reading-types";
import { generateAnalystReadingWithOpenAI } from "@/server/agent-tools-reading-generate-openai";

/**
 * AG-04 · lectura: OpenAI comenta cifras locales si responde; si no, plantilla de cifras.
 * No cambia precios ni pedidos.
 */
export async function generateAnalystReading(sku?: string): Promise<AnalystReading> {
  const focus = sku?.trim().toUpperCase() ?? "";
  const [margins, scenarios, orders] = await Promise.all([
    calculateMargin(focus || undefined),
    comparePriceScenarios(focus || undefined),
    getOrderFinancials(),
  ]);
  const cifras = buildCifrasReading(margins, scenarios, orders, focus);
  if (focus && margins.length === 0) {
    rememberAnalystReading(cifras);
    return cifras;
  }

  return generateAnalystReadingWithOpenAI({ focus, margins, scenarios, orders, cifras });
}
