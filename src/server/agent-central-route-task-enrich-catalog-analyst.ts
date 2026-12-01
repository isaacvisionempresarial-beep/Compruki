import { formatCop } from "@/lib/format";
import { calculateMargin, comparePriceScenarios } from "@/server/agent-tools";
import type { RoutedAgent } from "@/server/agent-central-types";

export async function enrichCatalogAnalyst(sku: string, uniqueAgents: RoutedAgent[], summary: string[]): Promise<string | null> {
  if (!uniqueAgents.includes("AG-04")) return null;
  if (!sku) {
    const margins = await calculateMargin();
    summary.push(`Analista: ${margins.length} productos; ${margins.filter((row) => row.margin > 0).length} con margen estimado positivo de la ficha. No es dinero cobrado.`);
    return null;
  }
  const [margins, scenarios] = await Promise.all([calculateMargin(sku), comparePriceScenarios(sku)]);
  const row = margins[0], [down, up] = [scenarios[0]?.scenarios[0], scenarios[0]?.scenarios[2]];
  if (!row) { summary.push(`Analista: no hay SKU ${sku} en el catálogo local.`); return null; }
  const marginNote = `${row.sku}: margen estimado ${formatCop(row.margin)} sobre el precio de la ficha ${formatCop(row.price)}. No es dinero cobrado.`;
  summary.push(`Analista: ${marginNote}`);
  if (down && up) summary.push(`Escenarios ±10 %: ${formatCop(down.margin)} / ${formatCop(up.margin)} (lectura: no guarda el precio ni es utilidad realizada).`);
  return marginNote;
}
