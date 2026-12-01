import type { OrderStatus } from "@/lib/demo-data";
import { accountHoldNote, readyCostGuide, skuCostScope } from "@/lib/order-costs";
import { type StoredSkuLine } from "@/lib/order-drift";
import { outsideCostBits } from "@/lib/order-sku-cost-notes-outside-bits";

export function outsideCostCopyNote(lines: StoredSkuLine[], current: { cost: number; shipping: number; commissions: number }) {
  if (!readyCostGuide({ sku: "", cost: current.cost, shipping: current.shipping, commissions: current.commissions })) return "";
  const outside = lines.filter((line) => skuCostScope(line.status) === "fuera");
  const { bits, touched } = outsideCostBits(outside, current);
  if (bits.length === 0) return "";
  const heldLines = outside.filter((line) => touched.has(line.number) && line.status);
  const holds = [...new Set(heldLines.map((line) => accountHoldNote(line.status as OrderStatus)))].filter(Boolean);
  const stay = touched.size === 1 ? "Sigue fuera" : "Siguen fuera";
  return `Si copias en los que siguen fuera, ${bits.join(". ")}. ${holds.join(" ")} ${stay}: el margen estimado y la utilidad no se mueven. El precio y el total guardado no cambian.`;
}
