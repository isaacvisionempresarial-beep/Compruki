import type { OrderStatus } from "@/lib/demo-data";
import { skuCostScope } from "@/lib/order-costs";
import { formatCop } from "@/lib/format";
import type { DriftLine, PriceGuide, StoredSkuLine } from "@/lib/order-drift-types";

export function storedSkuLines(
  orders: Array<{
    number: string;
    status?: OrderStatus;
    collected?: boolean;
    lines: Array<Pick<DriftLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">>;
  }>,
  sku: string,
): StoredSkuLine[] {
  const needle = sku.trim().toUpperCase();
  if (!needle) return [];
  const lines: StoredSkuLine[] = [];
  for (const order of orders) {
    for (const line of order.lines) {
      if (line.sku !== needle) continue;
      lines.push({
        number: order.number,
        ...(order.status ? { status: order.status } : {}),
        ...(order.collected ? { collected: true } : {}),
        unitPrice: line.unitPrice,
        ...(typeof line.unitCost === "number" ? { unitCost: line.unitCost } : {}),
        ...(typeof line.unitShipping === "number" ? { unitShipping: line.unitShipping } : {}),
        ...(typeof line.unitCommissions === "number" ? { unitCommissions: line.unitCommissions } : {}),
      });
    }
  }
  return lines;
}

export function priceDrift(order: { lines: DriftLine[] }, guides: PriceGuide[]) {
  const drifts: Array<{ sku: string; title: string; stored: number; current: number }> = [];
  for (const line of order.lines) {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!guide || guide.price === line.unitPrice) continue;
    drifts.push({ sku: line.sku, title: line.title, stored: line.unitPrice, current: guide.price });
  }
  return drifts;
}

export function priceDriftNote(drifts: Array<{ title: string; stored: number; current: number }>) {
  if (drifts.length === 0) return "";
  if (drifts.length === 1) {
    const drift = drifts[0];
    return `La ficha de ${drift.title} hoy está en ${formatCop(drift.current)}. Este pedido guardó ${formatCop(drift.stored)}. Cambiar la ficha no reescribe el total guardado. No es dinero cobrado.`;
  }
  return `La ficha cambió en ${drifts.map((drift) => drift.title).join(", ")}. Este pedido conserva el precio guardado. Cambiar la ficha no reescribe el total guardado. No es dinero cobrado.`;
}

export function orderPriceStayNote(order: { status: OrderStatus; lines: DriftLine[] }, guides: PriceGuide[]) {
  const note = priceDriftNote(priceDrift(order, guides));
  if (!note) return "";
  const scope = skuCostScope(order.status);
  if (scope === "fuera") {
    return `${note} No hay botón para reescribir ese precio. Este pedido sigue fuera: el margen estimado y la utilidad no lo usan.`;
  }
  if (scope === "cuentan") {
    return `${note} No hay botón para reescribir ese precio. Este pedido ya cuenta: el margen estimado y la utilidad siguen con el precio guardado.`;
  }
  return `${note} No hay botón para reescribir ese precio.`;
}