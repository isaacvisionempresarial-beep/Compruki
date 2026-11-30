import type { OrderStatus } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { accountHoldNote, readyCostGuide, skuCostScope } from "@/lib/order-costs";
import { type StoredSkuLine } from "@/lib/order-drift";
import { nameList } from "@/lib/order-sku-cost-groups";

export function outsideCostCopyNote(
  lines: StoredSkuLine[],
  current: { cost: number; shipping: number; commissions: number },
) {
  if (!readyCostGuide({ sku: "", cost: current.cost, shipping: current.shipping, commissions: current.commissions })) return "";
  const outside = lines.filter((line) => skuCostScope(line.status) === "fuera");
  const fields: Array<{ key: "unitCost" | "unitShipping" | "unitCommissions"; label: string; today: number }> = [
    { key: "unitCost", label: "el costo", today: current.cost },
    { key: "unitShipping", label: "el envío estimado", today: current.shipping },
    { key: "unitCommissions", label: "las comisiones estimadas", today: current.commissions },
  ];
  const bits: string[] = [];
  const touched = new Set<string>();
  for (const field of fields) {
    const rows = outside.filter((line) => typeof line[field.key] === "number" && line[field.key] !== field.today);
    if (rows.length === 0) continue;
    for (const row of rows) touched.add(row.number);
    const storedValues = [...new Set(rows.map((row) => row[field.key] as number))];
    const who = nameList(rows.map((row) => row.number));
    const verb = rows.length === 1 ? "guarda" : "guardan";
    const move = rows.length === 1 ? "pasaría" : "pasarían";
    const stored = storedValues.length === 1 ? formatCop(storedValues[0]) : "cifras distintas";
    bits.push(`${who} ${verb} ${field.label} en ${stored} y ${move} a ${formatCop(field.today)}`);
  }
  if (bits.length === 0) return "";
  const holds = [
    ...new Set(
      outside
        .filter((line) => touched.has(line.number) && line.status)
        .map((line) => accountHoldNote(line.status as OrderStatus)),
    ),
  ].filter(Boolean);
  const stay = touched.size === 1 ? "Sigue fuera" : "Siguen fuera";
  return `Si copias en los que siguen fuera, ${bits.join(". ")}. ${holds.join(" ")} ${stay}: el margen estimado y la utilidad no se mueven. El precio y el total guardado no cambian.`;
}