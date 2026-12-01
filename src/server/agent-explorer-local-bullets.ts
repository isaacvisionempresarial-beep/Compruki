import { formatCop } from "@/lib/format";
import type { ExplorerProduct } from "@/server/agent-explorer-types";

export function buildLocalExplorerBullets(results: ExplorerProduct[], query: string, category: string): string[] {
  const filters = [query ? `«${query}»` : null, category ? `categoría ${category}` : null].filter(Boolean).join(", ");
  const count = `${results.length} producto${results.length === 1 ? "" : "s"}`;
  const head = filters ? `Shortlist local con ${count} · ${filters}.` : `Shortlist local con ${count} del catálogo.`;
  const top = results[0];
  return [
    `${head} No es Dropi en vivo.`,
    top
      ? `Primero: ${top.sku} · ${top.title} · margen estimado ${formatCop(top.margin)}. No es dinero cobrado.`
      : "Sin coincidencias en el catálogo local. Buscar no cambia el catálogo.",
  ];
}
