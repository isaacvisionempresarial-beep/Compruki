import { formatCop } from "@/lib/format";
import { calculateMargin, comparePriceScenarios } from "@/server/agent-tools";
import type { RoutedAgent } from "@/server/agent-central-types";

export async function enrichCatalogAnalyst(
  sku: string,
  uniqueAgents: RoutedAgent[],
  summary: string[],
): Promise<string | null> {
  if (!uniqueAgents.includes("AG-04")) return null;
  let marginNote: string | null = null;
  if (sku) {
    const [margins, scenarios] = await Promise.all([calculateMargin(sku), comparePriceScenarios(sku)]);
    const row = margins[0];
    const scenario = scenarios[0];
    if (row) {
      marginNote = `${row.sku}: margen estimado ${formatCop(row.margin)} sobre el precio de la ficha ${formatCop(row.price)}. No es dinero cobrado.`;
      summary.push(`Analista: ${marginNote}`);
      if (scenario) {
        const down = scenario.scenarios[0];
        const up = scenario.scenarios[2];
        if (down && up) {
          summary.push(
            `Escenarios ±10 %: ${formatCop(down.margin)} / ${formatCop(up.margin)} (lectura: no guarda el precio ni es utilidad realizada).`,
          );
        }
      }
    } else {
      summary.push(`Analista: no hay SKU ${sku} en el catálogo local.`);
    }
  } else {
    const margins = await calculateMargin();
    const positive = margins.filter((row) => row.margin > 0).length;
    summary.push(
      `Analista: ${margins.length} productos; ${positive} con margen estimado positivo de la ficha. No es dinero cobrado.`,
    );
  }
  return marginNote;
}
