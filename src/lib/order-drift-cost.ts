import type { OrderStatus } from "@/lib/demo-data";
import { readyCostGuide, type CostGuide } from "@/lib/order-costs";
import { formatCop } from "@/lib/format";
import type { DriftLine, PriceGuide } from "@/lib/order-drift-types";

export function costDrift(order: { lines: DriftLine[] }, guides: CostGuide[]) {
  const drifts: Array<{ sku: string; title: string; fields: Array<{ label: string; stored: number; current: number }> }> = [];
  for (const line of order.lines) {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!readyCostGuide(guide)) continue;
    const fields: Array<{ label: string; stored: number; current: number }> = [];
    if (typeof line.unitCost === "number" && line.unitCost !== guide.cost) {
      fields.push({ label: "el costo", stored: line.unitCost, current: guide.cost });
    }
    if (typeof line.unitShipping === "number" && line.unitShipping !== guide.shipping) {
      fields.push({ label: "el envío estimado", stored: line.unitShipping, current: guide.shipping });
    }
    if (typeof line.unitCommissions === "number" && line.unitCommissions !== guide.commissions) {
      fields.push({ label: "las comisiones estimadas", stored: line.unitCommissions, current: guide.commissions });
    }
    if (fields.length === 0) continue;
    drifts.push({ sku: line.sku, title: line.title, fields });
  }
  return drifts;
}

export function costDriftNote(drifts: Array<{ title: string; fields: Array<{ label: string; stored: number; current: number }> }>) {
  if (drifts.length === 0) return "";
  const tail = "Cambiar la ficha no reescribe lo guardado. No es dinero cobrado. El total guardado no cambia.";
  if (drifts.length === 1) {
    const drift = drifts[0];
    const today = drift.fields.map((field) => `${field.label} en ${formatCop(field.current)}`).join(", ");
    const stored = drift.fields.map((field) => `${field.label} en ${formatCop(field.stored)}`).join(", ");
    return `La ficha de ${drift.title} hoy tiene ${today}. Este pedido guardó ${stored}. ${tail}`;
  }
  return `La ficha cambió el costo guardado en ${drifts.map((drift) => drift.title).join(", ")}. Este pedido conserva esas cifras. ${tail}`;
}

const CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

type ResultOrder = {
  number: string;
  status: OrderStatus;
  lines: DriftLine[];
};

function resultEntries(orders: ResultOrder[], sku: string) {
  return orders
    .filter((order) => CONFIRMED.includes(order.status) || order.status === "devuelto")
    .flatMap((order) => order.lines.filter((line) => line.sku === sku).map((line) => ({ number: order.number, line })));
}

function driftingNumbers(entries: Array<{ number: string; line: DriftLine }>, differs: (line: DriftLine) => boolean) {
  const numbers: string[] = [];
  for (const entry of entries) {
    if (!differs(entry.line) || numbers.includes(entry.number)) continue;
    numbers.push(entry.number);
  }
  return numbers;
}

function orderPhrase(numbers: string[]) {
  if (numbers.length === 0) return "Estos pedidos";
  if (numbers.length === 1) return numbers[0];
  if (numbers.length === 2) return `${numbers[0]} y ${numbers[1]}`;
  return `${numbers.slice(0, -1).join(", ")} y ${numbers[numbers.length - 1]}`;
}

function storedAmounts(lines: DriftLine[], pick: (line: DriftLine) => number | undefined, current: number) {
  const values = new Set<number>();
  for (const line of lines) {
    const value = pick(line);
    if (typeof value === "number" && value !== current) values.add(value);
  }
  return [...values];
}

export function resultDriftNote(
  orders: ResultOrder[],
  sku: string,
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
) {
  const entries = resultEntries(orders, sku);
  const lines = entries.map((entry) => entry.line);
  if (lines.length === 0) return "";
  const parts: string[] = [];
  const price = priceGuides.find((guide) => guide.sku === sku);
  if (price) {
    const stored = storedAmounts(lines, (line) => line.unitPrice, price.price);
    const numbers = driftingNumbers(entries, (line) => line.unitPrice !== price.price);
    const who = `${orderPhrase(numbers)} ${numbers.length === 1 ? "guardó" : "guardaron"}`;
    if (stored.length === 1) {
      parts.push(
        `La ficha hoy está en ${formatCop(price.price)}. ${who} ${formatCop(stored[0])}. El margen estimado y la utilidad siguen con el precio guardado. Cambiar la ficha no los reescribe. No es dinero cobrado.`,
      );
    } else if (stored.length > 1) {
      parts.push(
        `La ficha hoy está en ${formatCop(price.price)}. ${who} precios distintos. El margen estimado y la utilidad siguen con el precio guardado. Cambiar la ficha no los reescribe. No es dinero cobrado.`,
      );
    }
  }
  const cost = costGuides.find((guide) => guide.sku === sku);
  if (readyCostGuide(cost)) {
    const fields = [
      { label: "el costo", current: cost.cost, stored: storedAmounts(lines, (line) => line.unitCost, cost.cost) },
      { label: "el envío estimado", current: cost.shipping, stored: storedAmounts(lines, (line) => line.unitShipping, cost.shipping) },
      { label: "las comisiones estimadas", current: cost.commissions, stored: storedAmounts(lines, (line) => line.unitCommissions, cost.commissions) },
    ].filter((field) => field.stored.length > 0);
    if (fields.length > 0) {
      const today = fields.map((field) => `${field.label} en ${formatCop(field.current)}`).join(", ");
      const stored = fields
        .map((field) => `${field.label} en ${field.stored.length === 1 ? formatCop(field.stored[0]) : "cifras distintas"}`)
        .join(", ");
      const numbers = driftingNumbers(
        entries,
        (line) =>
          (typeof line.unitCost === "number" && line.unitCost !== cost.cost) ||
          (typeof line.unitShipping === "number" && line.unitShipping !== cost.shipping) ||
          (typeof line.unitCommissions === "number" && line.unitCommissions !== cost.commissions),
      );
      const who = `${orderPhrase(numbers)} ${numbers.length === 1 ? "guardó" : "guardaron"}`;
      parts.push(
        `La ficha hoy tiene ${today}. ${who} ${stored}. El margen estimado y la utilidad siguen con lo guardado. Cambiar la ficha no los reescribe. No es dinero cobrado. El total guardado no cambia.`,
      );
    }
  }
  return parts.join(" ");
}