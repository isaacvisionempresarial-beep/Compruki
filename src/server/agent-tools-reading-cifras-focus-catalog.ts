import { formatCop } from "@/lib/format";
import type { MarginBreakdown } from "@/server/agent-tools-margin";
export function cifrasCatalogBullets(margins: MarginBreakdown[]): string[] {
  const positive = margins.filter((item) => item.margin > 0).length, weak = [...margins].sort((a, b) => a.margin - b.margin).slice(0, 2);
  return [
    `Catálogo: ${margins.length} productos; ${positive} con margen estimado positivo de la ficha. No es dinero cobrado.`,
    ...(weak[0] ? [`Menor margen estimado en ficha: ${weak.map((item) => `${item.sku} ${formatCop(item.margin)}`).join(" · ")}. Solo lectura.`] : []),
  ];
}
