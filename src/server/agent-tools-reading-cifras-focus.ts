import { formatCop } from "@/lib/format";
import type { MarginBreakdown, ProductScenarios } from "@/server/agent-tools-margin";
import { cifrasCatalogBullets } from "@/server/agent-tools-reading-cifras-focus-catalog";
export function cifrasFocusBullets(margins: MarginBreakdown[], scenarios: ProductScenarios[], focus: string): string[] {
  const bullets: string[] = [], row = focus ? margins.find((item) => item.sku === focus) : null, scenario = focus ? scenarios.find((item) => item.sku === focus) : null;
  if (focus && !row) bullets.push(`SKU ${focus} no está en el catálogo local.`);
  else if (row) {
    bullets.push(`${row.sku}: margen estimado ${formatCop(row.margin)} sobre precio de ficha ${formatCop(row.price)}. No es dinero cobrado.`);
    const down = scenario?.scenarios[0], up = scenario?.scenarios[2];
    if (down && up) bullets.push(`Escenarios ±10 %: ${formatCop(down.margin)} / ${formatCop(up.margin)}. Lectura: no guarda el precio ni es utilidad realizada.`);
  } else bullets.push(...cifrasCatalogBullets(margins));
  return bullets;
}
