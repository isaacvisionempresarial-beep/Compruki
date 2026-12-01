import { buildTemplateDrafts } from "@/server/agent-content";
import { searchLocalCatalog } from "@/server/agent-explorer";
import type { RoutedAgent } from "@/server/agent-central-types";
import type { SuggestedLink } from "@/server/agent-central-route-task-enrich-types";

export async function enrichCatalogCreator(
  intent: string,
  sku: string,
  uniqueAgents: RoutedAgent[],
  summary: string[],
  suggestedLinks: SuggestedLink[],
): Promise<string[]> {
  if (!uniqueAgents.includes("AG-03")) return [];
  const targetSku = sku || (await searchLocalCatalog(intent, "")).results[0]?.sku || "";
  if (!targetSku) {
    summary.push("Creador: indica un SKU para generar borradores plantilla.");
    return [];
  }
  const packed = await buildTemplateDrafts(targetSku);
  const draftChannels = packed?.drafts.map((draft) => draft.channel) ?? [];
  summary.push(
    draftChannels.length > 0
      ? `Creador: plantillas de ${targetSku} (${draftChannels.join(", ")}). No se guardaron ni se publicaron. El precio no cambió.`
      : `Creador: no se pudieron armar borradores para ${targetSku}.`,
  );
  suggestedLinks.push({
    label: `Plantillas ${targetSku}`,
    href: `/panel/agentes?sku=${encodeURIComponent(targetSku)}`,
  });
  return draftChannels;
}
