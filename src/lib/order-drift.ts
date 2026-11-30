/** Diferencias entre ficha de hoy y cifras guardadas en pedidos. */
import type { OrderStatus } from "@/lib/demo-data";
import {
  readyCostGuide,
  skuCostScope,
  type CostGuide,
} from "@/lib/order-costs";
import { formatCop } from "@/lib/format";

export type PriceGuide = { sku: string; price: number };

export type DriftLine = {
  sku: string;
  title: string;
  unitPrice: number;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

export type StoredSkuLine = {
  number: string;
  status?: OrderStatus;
  collected?: boolean;
  unitPrice: number;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

export function priceDrift(order: { lines: DriftLine[] }, guides: PriceGuide[]) {
  const drifts: Array<{ sku: string; title: string; stored: number; current: number }> = [];
  for (const line of order.lines) {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!guide || guide.price === line.unitPrice) continue;
    drifts.push({ sku: line.sku, title: line.title, stored: line.unitPrice, current: guide.price });
  }
  return drifts;
}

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

export function fichaDrift(
  lines: StoredSkuLine[],
  current: { price: number | null; cost: number | null; shipping: number | null; commissions: number | null },
) {
  const priceNumbers: string[] = [];
  const storedPrices = new Set<number>();
  const costNumbers: string[] = [];
  const pendingNumbers: string[] = [];
  const cancelNumbers: string[] = [];
  const incidenceNumbers: string[] = [];
  const returnedNumbers: string[] = [];
  const holdLists: Partial<Record<OrderStatus, string[]>> = {
    pendiente_confirmacion: pendingNumbers,
    cancelado: cancelNumbers,
    incidencia: incidenceNumbers,
    devuelto: returnedNumbers,
  };
  const costBuckets = new Map<string, { label: string; current: number; stored: number[] }>();
  const remember = (key: string, label: string, currentValue: number | null, stored: number | undefined) => {
    if (currentValue === null || typeof stored !== "number" || stored === currentValue) return false;
    const field = costBuckets.get(key) ?? { label, current: currentValue, stored: [] };
    if (!field.stored.includes(stored)) field.stored.push(stored);
    costBuckets.set(key, field);
    return true;
  };
  for (const line of lines) {
    if (current.price !== null && line.unitPrice !== current.price) {
      if (!priceNumbers.includes(line.number)) priceNumbers.push(line.number);
      storedPrices.add(line.unitPrice);
    }
    const costDiffers =
      remember("cost", "el costo", current.cost, line.unitCost) ||
      remember("shipping", "el envío estimado", current.shipping, line.unitShipping) ||
      remember("commissions", "las comisiones estimadas", current.commissions, line.unitCommissions);
    if (costDiffers && !costNumbers.includes(line.number)) costNumbers.push(line.number);
    const drifted = priceNumbers.includes(line.number) || costNumbers.includes(line.number);
    const hold = line.status ? holdLists[line.status] : undefined;
    if (drifted && hold && !hold.includes(line.number)) hold.push(line.number);
  }
  return {
    priceNumbers,
    storedPrices: [...storedPrices],
    costNumbers,
    pendingNumbers,
    cancelNumbers,
    incidenceNumbers,
    returnedNumbers,
    costFields: ["cost", "shipping", "commissions"].flatMap((key) => {
      const field = costBuckets.get(key);
      return field ? [field] : [];
    }),
  };
}

export function fichaDriftNote(
  drift: {
    priceNumbers: string[];
    storedPrices: number[];
    costNumbers: string[];
    pendingNumbers: string[];
    cancelNumbers: string[];
    incidenceNumbers: string[];
    returnedNumbers: string[];
    costFields: Array<{ label: string; current: number; stored: number[] }>;
  },
  price: number | null,
) {
  const parts: string[] = [];
  if (price !== null && drift.priceNumbers.length > 0) {
    const count = drift.priceNumbers.length === 1 ? "1 pedido guardó" : `${drift.priceNumbers.length} pedidos guardaron`;
    const stored = drift.storedPrices.length === 1 ? formatCop(drift.storedPrices[0]) : "precios distintos";
    parts.push(
      `La ficha está en ${formatCop(price)}. ${count} ${stored}. Guardar la ficha no reescribe el total. No es dinero cobrado.`,
    );
  }
  if (drift.costFields.length > 0) {
    const today = drift.costFields.map((field) => `${field.label} en ${formatCop(field.current)}`).join(", ");
    const stored = drift.costFields
      .map((field) => `${field.label} en ${field.stored.length === 1 ? formatCop(field.stored[0]) : "cifras distintas"}`)
      .join(", ");
    const who = drift.costNumbers.length === 1 ? "Ese pedido guardó" : "Esos pedidos guardaron";
    parts.push(`La ficha hoy tiene ${today}. ${who} ${stored}. Guardar la ficha no lo reescribe. El total guardado no cambia.`);
  }
  if (drift.pendingNumbers.length === 1) {
    parts.push(`${drift.pendingNumbers[0]} sigue pendiente y no entra al margen ni a la utilidad.`);
  } else if (drift.pendingNumbers.length > 1) {
    parts.push(`${drift.pendingNumbers.join(", ")} siguen pendientes y no entran al margen ni a la utilidad.`);
  }
  if (drift.cancelNumbers.length === 1) {
    parts.push(`${drift.cancelNumbers[0]} está cancelado y no entra al margen ni a la utilidad.`);
  } else if (drift.cancelNumbers.length > 1) {
    parts.push(`${drift.cancelNumbers.join(", ")} están cancelados y no entran al margen ni a la utilidad.`);
  }
  if (drift.incidenceNumbers.length === 1) {
    parts.push(`${drift.incidenceNumbers[0]} está en incidencia y no suma como venta confirmada mientras dure.`);
  } else if (drift.incidenceNumbers.length > 1) {
    parts.push(`${drift.incidenceNumbers.join(", ")} están en incidencia y no suman como venta confirmada mientras dure.`);
  }
  if (drift.returnedNumbers.length === 1) {
    parts.push(`${drift.returnedNumbers[0]} está devuelto y el total guardado no entra a la utilidad.`);
  } else if (drift.returnedNumbers.length > 1) {
    parts.push(`${drift.returnedNumbers.join(", ")} están devueltos y el total guardado no entra a la utilidad.`);
  }
  return parts.join(" ");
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
