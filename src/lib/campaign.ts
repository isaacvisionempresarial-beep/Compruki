export { readCampaignSkus, rememberCampaignSku } from "@/lib/campaign-storage";

export const CAMPAIGN_ORIGIN = "campana";

export function campaignPath(sku: string) { return `/tienda/producto/${sku}?origen=${CAMPAIGN_ORIGIN}`; }

export function campaignSkusInOrder(lines: Array<{ sku: string }>, marked: string[]) {
  const wanted = new Set(marked.map((sku) => sku.toUpperCase()));
  return [...new Set(lines.map((line) => line.sku.toUpperCase()).filter((sku) => wanted.has(sku)))];
}
