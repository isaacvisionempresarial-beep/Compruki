/** Costos de ficha, márgenes y utilidad realizada. */
import type { OrderStatus } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";

export type CostGuide = {
  sku: string;
  cost: number;
  shipping: number;
  commissions: number;
};

export type CostLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: import("@/lib/catalog").SizeKind;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

export type CostOrder = {
  status: OrderStatus;
  collected: boolean;
  total: number;
  lines: CostLine[];
  history?: Array<{ summary: string }>;
  actualShipping?: number;
  collectionCost?: number;
  returnFreight?: number;
};

export type SkuCostScope = "cuentan" | "fuera";

const COST_COUNTED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];
const COST_OUTSIDE: OrderStatus[] = ["pendiente_confirmacion", "cancelado", "incidencia", "devuelto"];

export function skuCostScope(status: OrderStatus | undefined): SkuCostScope | null {
  if (!status) return null;
  if (COST_COUNTED.includes(status)) return "cuentan";
  if (COST_OUTSIDE.includes(status)) return "fuera";
  return null;
}

export function accountHoldNote(status: OrderStatus) {
  if (status === "pendiente_confirmacion") return "Sigue pendiente: no entra al margen ni a la utilidad.";
  if (status === "cancelado") return "Está cancelado: no entra al margen ni a la utilidad.";
  if (status === "incidencia") return "Está en incidencia: no suma como venta confirmada mientras dure.";
  if (status === "devuelto") return "Está devuelto: el total guardado no entra a la utilidad.";
  return "";
}

function lineNeedsCatalogCost(line: Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions">) {
  return typeof line.unitCost !== "number" || typeof line.unitShipping !== "number" || typeof line.unitCommissions !== "number";
}

export function needsCatalogCost(order: {
  lines: Array<Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions"> & { title?: string }>;
}) {
  return order.lines.some(lineNeedsCatalogCost);
}

export function catalogCostQueueNote(order: {
  lines: Array<Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions" | "title">>;
}) {
  const titles = order.lines.filter(lineNeedsCatalogCost).map((line) => line.title);
  if (titles.length === 0) return "";
  if (titles.length === 1) return `Falta el costo de ${titles[0]}.`;
  return `Falta el costo de ${titles.slice(0, -1).join(", ")} y ${titles[titles.length - 1]}.`;
}

export function collectedWithoutCost(order: {
  status: OrderStatus;
  collected: boolean;
  lines: CostLine[];
}) {
  return order.status === "entregado" && order.collected && needsCatalogCost(order);
}

export function costQueueWarning(order: {
  status: OrderStatus;
  collected: boolean;
  lines: CostLine[];
}) {
  const base = catalogCostQueueNote(order);
  if (!base) return base;
  const kept = " El total guardado no cambia.";
  if (!collectedWithoutCost(order)) return `${base}${kept}`;
  return `${base} Ya está cobrado y no entra en la utilidad realizada.${kept}`;
}

function historyClaimedRealizedUtility(history: Array<{ summary: string }> = []) {
  return history.some(
    (event) =>
      event.summary.includes("cuenta como utilidad realizada") ||
      event.summary.includes("Reemplaza las comisiones estimadas en la utilidad realizada"),
  );
}

export function storedUtilityCaveat(order: {
  status: OrderStatus;
  collected: boolean;
  lines: CostLine[];
  history?: Array<{ summary: string }>;
}) {
  if (!historyClaimedRealizedUtility(order.history)) return "";
  if (order.status === "entregado" && order.collected && !needsCatalogCost(order)) return "";
  if (collectedWithoutCost(order)) {
    return "Esas notas quedaron guardadas. Hoy no entra en la utilidad realizada: falta el costo del producto.";
  }
  if (order.status === "devuelto") {
    return "Esas notas quedaron guardadas. El pedido está devuelto y no entra en la utilidad realizada.";
  }
  return "";
}

export function collectionMarkSummary(order: { lines: CostLine[] }, collected: boolean) {
  if (collected) {
    return needsCatalogCost(order)
      ? "Marcó el recaudo contra entrega. Sin el costo del producto no entra en la utilidad realizada. El total guardado no cambió. No es dinero cobrado."
      : "Marcó el recaudo contra entrega. Entra en la utilidad realizada. El total guardado no cambió. No es dinero cobrado.";
  }
  return needsCatalogCost(order)
    ? "Quitó el recaudo contra entrega. El pedido sigue fuera de la utilidad realizada. El total guardado no cambió. No es dinero cobrado."
    : "Quitó el recaudo. Deja de contar como utilidad realizada. El total guardado no cambió. No es dinero cobrado.";
}

export function collectionAmountSummary(order: { lines: CostLine[] }, amount: number | null) {
  if (amount === null) {
    return needsCatalogCost(order)
      ? "Quitó el recaudo real. El pedido sigue fuera de la utilidad realizada. No es dinero cobrado."
      : "Quitó el recaudo real. La utilidad vuelve a usar las comisiones estimadas. No es dinero cobrado.";
  }
  return needsCatalogCost(order)
    ? `Anotó el recaudo real en ${formatCop(amount)}. Sin el costo del producto no entra en la utilidad realizada. No es dinero cobrado.`
    : `Anotó el recaudo real en ${formatCop(amount)}. Reemplaza las comisiones estimadas en la utilidad realizada. No es dinero cobrado.`;
}

export function shippingClearedSummary(order: { lines: CostLine[] }) {
  return needsCatalogCost(order)
    ? "Quitó el flete real. Sin el costo del producto no entra en la utilidad realizada. No es dinero cobrado."
    : "Quitó el flete real. La utilidad vuelve a usar el flete estimado. No es dinero cobrado.";
}

export function readyCostGuide(guide: CostGuide | undefined): guide is CostGuide {
  return Boolean(
    guide &&
      Number.isInteger(guide.cost) &&
      guide.cost >= 0 &&
      Number.isInteger(guide.shipping) &&
      guide.shipping >= 0 &&
      Number.isInteger(guide.commissions) &&
      guide.commissions >= 0,
  );
}

export function catalogCostLines(order: { lines: CostLine[] }, guides: CostGuide[]) {
  return order.lines.filter(lineNeedsCatalogCost).map((line) => {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!readyCostGuide(guide)) return { title: line.title, sku: line.sku, ready: false as const };
    return {
      title: line.title,
      sku: line.sku,
      ready: true as const,
      cost: guide.cost,
      shipping: guide.shipping,
      commissions: guide.commissions,
    };
  });
}

export function lineMargin(line: CostLine) {
  const cost = line.unitCost;
  const shipping = line.unitShipping;
  const commissions = line.unitCommissions;
  if (typeof cost !== "number" || typeof shipping !== "number" || typeof commissions !== "number") return null;
  return (line.unitPrice - cost - shipping - commissions) * line.quantity;
}

export function orderMargin(order: { lines: CostLine[] }) {
  let sum = 0;
  for (const line of order.lines) {
    const margin = lineMargin(line);
    if (margin === null) return null;
    sum += margin;
  }
  return sum;
}

export function orderRealizedMargin(order: CostOrder) {
  if (order.status !== "entregado" || !order.collected) return null;
  let cost = 0;
  let commissions = 0;
  let estimatedShipping = 0;
  for (const line of order.lines) {
    if (typeof line.unitCost !== "number" || typeof line.unitCommissions !== "number") return null;
    if (typeof order.actualShipping !== "number" && typeof line.unitShipping !== "number") return null;
    cost += line.unitCost * line.quantity;
    commissions += line.unitCommissions * line.quantity;
    if (typeof line.unitShipping === "number") estimatedShipping += line.unitShipping * line.quantity;
  }
  const shipping = typeof order.actualShipping === "number" ? order.actualShipping : estimatedShipping;
  const fees = typeof order.collectionCost === "number" ? order.collectionCost : commissions;
  return order.total - cost - fees - shipping;
}

export function appliedCollectionCost(order: CostOrder) {
  if (typeof order.collectionCost !== "number") return 0;
  return orderRealizedMargin(order) === null ? 0 : order.collectionCost;
}

export function recordedReturnFreight(order: Pick<CostOrder, "status" | "returnFreight">) {
  return order.status === "devuelto" && typeof order.returnFreight === "number" ? order.returnFreight : 0;
}

export function previewMarginsWithCatalogCosts(order: CostOrder, guides: CostGuide[]) {
  const gaps = catalogCostLines(order, guides);
  if (gaps.length === 0 || gaps.some((row) => !row.ready)) return null;
  let gapIndex = 0;
  const lines = order.lines.map((line) => {
    if (!lineNeedsCatalogCost(line)) return line;
    const row = gaps[gapIndex++];
    if (!row || !row.ready) return line;
    return {
      ...line,
      unitCost: typeof line.unitCost === "number" ? line.unitCost : row.cost,
      unitShipping: typeof line.unitShipping === "number" ? line.unitShipping : row.shipping,
      unitCommissions: typeof line.unitCommissions === "number" ? line.unitCommissions : row.commissions,
    };
  });
  const draft = { ...order, lines };
  return {
    estimated: orderMargin(draft),
    realized: orderRealizedMargin(draft),
  };
}

export function adoptCatalogCosts(order: { lines: CostLine[] }, guides: CostGuide[]) {
  let filled = false;
  let replaced = false;
  const lines: CostLine[] = [];
  for (const line of order.lines) {
    const guide = guides.find((item) => item.sku === line.sku);
    const ready = readyCostGuide(guide);
    const missingCost = typeof line.unitCost !== "number";
    const missingShipping = typeof line.unitShipping !== "number";
    const missingCommissions = typeof line.unitCommissions !== "number";
    const costDiffers = ready && typeof line.unitCost === "number" && line.unitCost !== guide.cost;
    const shippingDiffers = ready && typeof line.unitShipping === "number" && line.unitShipping !== guide.shipping;
    const commissionsDiffer = ready && typeof line.unitCommissions === "number" && line.unitCommissions !== guide.commissions;
    const missing = missingCost || missingShipping || missingCommissions;
    const differs = Boolean(costDiffers || shippingDiffers || commissionsDiffer);
    if (!missing && !differs) {
      lines.push(line);
      continue;
    }
    if (!readyCostGuide(guide)) {
      return {
        lines: order.lines,
        mode: "igual" as const,
        error: `La ficha de ${line.title} ya no tiene el costo, el envío y las comisiones.`,
      };
    }
    if (missing) filled = true;
    if (differs) replaced = true;
    lines.push({
      ...line,
      unitCost: guide.cost,
      unitShipping: guide.shipping,
      unitCommissions: guide.commissions,
    });
  }
  const mode: "igual" | "anotar" | "reemplazar" = replaced ? "reemplazar" : filled ? "anotar" : "igual";
  return { lines, mode, error: null as string | null };
}

export function adoptSkuCosts(order: { lines: CostLine[]; total: number }, sku: string, guide: CostGuide | undefined) {
  const needle = sku.trim().toUpperCase();
  let replaced = false;
  const lines: CostLine[] = [];
  for (const line of order.lines) {
    if (line.sku !== needle) {
      lines.push(line);
      continue;
    }
    if (!readyCostGuide(guide)) {
      const hasStored =
        typeof line.unitCost === "number" || typeof line.unitShipping === "number" || typeof line.unitCommissions === "number";
      if (!hasStored) {
        lines.push(line);
        continue;
      }
      return {
        lines: order.lines,
        total: order.total,
        mode: "igual" as const,
        error: `La ficha de ${line.title} ya no tiene el costo, el envío y las comisiones.`,
      };
    }
    const differs =
      (typeof line.unitCost === "number" && line.unitCost !== guide.cost) ||
      (typeof line.unitShipping === "number" && line.unitShipping !== guide.shipping) ||
      (typeof line.unitCommissions === "number" && line.unitCommissions !== guide.commissions);
    if (!differs) {
      lines.push(line);
      continue;
    }
    replaced = true;
    lines.push({
      ...line,
      unitCost: guide.cost,
      unitShipping: guide.shipping,
      unitCommissions: guide.commissions,
    });
  }
  if (!replaced) return { lines: order.lines, total: order.total, mode: "igual" as const, error: null as string | null };
  return { lines, total: order.total, mode: "reemplazar" as const, error: null as string | null };
}

function joinSpanish(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} y ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
}

function sentenceCase(value: string) {
  return value ? `${value.charAt(0).toUpperCase()}${value.slice(1)}` : value;
}

export function catalogCostMix(before: CostLine[], after: CostLine[]) {
  const gaps: string[] = [];
  const swaps: string[] = [];
  const count = Math.min(before.length, after.length);
  for (let index = 0; index < count; index += 1) {
    const was = before[index];
    const now = after[index];
    const missing: Array<{ label: string; amount: number }> = [];
    const changed: Array<{ label: string; stored: number; current: number }> = [];
    const fields: Array<[string, number | undefined, number | undefined]> = [
      ["el costo", was.unitCost, now.unitCost],
      ["el envío estimado", was.unitShipping, now.unitShipping],
      ["las comisiones estimadas", was.unitCommissions, now.unitCommissions],
    ];
    for (const [label, previous, next] of fields) {
      if (typeof next !== "number") continue;
      if (typeof previous !== "number") missing.push({ label, amount: next });
      else if (previous !== next) changed.push({ label, stored: previous, current: next });
    }
    if (missing.length === 1) gaps.push(`Falta ${missing[0].label} de ${was.title}, hoy en ${formatCop(missing[0].amount)}.`);
    else if (missing.length > 1) {
      gaps.push(
        `Faltan ${joinSpanish(missing.map((item) => item.label))} de ${was.title}, hoy en ${joinSpanish(missing.map((item) => formatCop(item.amount)))}.`,
      );
    }
    if (changed.length === 1) {
      swaps.push(
        `${sentenceCase(changed[0].label)} de ${was.title} pasaría de ${formatCop(changed[0].stored)} a ${formatCop(changed[0].current)}.`,
      );
    } else if (changed.length > 1) {
      const [first, ...rest] = changed;
      swaps.push(
        `${sentenceCase(first.label)} de ${was.title} pasaría de ${formatCop(first.stored)} a ${formatCop(first.current)} y ${joinSpanish(rest.map((item) => `${item.label} de ${formatCop(item.stored)} a ${formatCop(item.current)}`))}.`,
      );
    }
  }
  return { filled: gaps.length > 0, replaced: swaps.length > 0, detail: [...gaps, ...swaps].join(" ") };
}

function costShiftSaved(before: number | null, after: number) {
  if (before === null) return `no cerraba y queda en ${formatCop(after)}`;
  if (before === after) return `sigue en ${formatCop(after)}`;
  return `pasa de ${formatCop(before)} a ${formatCop(after)}`;
}

export function catalogCostSummary(mode: "anotar" | "reemplazar", order?: CostOrder, nextLines?: CostLine[]) {
  const mix = order && nextLines ? catalogCostMix(order.lines, nextLines) : null;
  const action =
    mix?.filled && mix.replaced
      ? "Anotó lo que faltaba y reemplazó lo que ya no coincidía con la ficha de hoy."
      : mode === "reemplazar"
        ? "Reemplazó el costo guardado con las cifras de la ficha de hoy."
        : "Anotó el costo, el envío y las comisiones de la ficha.";
  const kept = "El precio del pedido no cambió. El total guardado no cambió. No es dinero cobrado.";
  if (!order || !nextLines) return `${action} ${kept}`;
  const next = { ...order, lines: nextLines, total: order.total };
  const scope = skuCostScope(order.status);
  const parts = [action];
  if (scope === "fuera") {
    parts.push("El pedido sigue fuera de la cuenta. El margen estimado y la utilidad no se movieron.");
  } else if (scope === "cuentan") {
    const after = orderMargin(next);
    parts.push(
      after === null
        ? "El pedido ya contaba. El margen estimado no cierra: otra línea sigue sin costo, envío o comisiones."
        : `El pedido ya contaba. El margen estimado ${costShiftSaved(orderMargin(order), after)}.`,
    );
    if (order.status === "entregado" && order.collected) {
      const profit = orderRealizedMargin(next);
      if (profit !== null) {
        parts.push(
          `La utilidad realizada ${costShiftSaved(orderRealizedMargin(order), profit)}, con el flete y el recaudo ya anotados. No es un cobro nuevo.`,
        );
      }
    }
  }
  parts.push(kept);
  return parts.join(" ");
}

export function previewMarginsWithFreight(
  order: CostOrder,
  draft: {
    actualShipping?: number | null;
    collectionCost?: number | null;
    returnFreight?: number | null;
  },
) {
  const next: CostOrder = { ...order };
  if ("actualShipping" in draft) {
    if (typeof draft.actualShipping === "number") next.actualShipping = draft.actualShipping;
    else delete next.actualShipping;
  }
  if ("collectionCost" in draft) {
    if (typeof draft.collectionCost === "number") next.collectionCost = draft.collectionCost;
    else delete next.collectionCost;
  }
  if ("returnFreight" in draft) {
    if (typeof draft.returnFreight === "number") next.returnFreight = draft.returnFreight;
    else delete next.returnFreight;
  }
  return {
    realized: orderRealizedMargin(next),
    returnFreight: recordedReturnFreight(next),
  };
}

export function costShiftPhrase(before: number | null, after: number) {
  if (before === null) return `hoy no cierra y quedaría en ${formatCop(after)}`;
  if (before === after) return `sigue en ${formatCop(after)}`;
  return `pasa de ${formatCop(before)} a ${formatCop(after)}`;
}

export function orderCostCopyNote(order: CostOrder, guides: CostGuide[]) {
  const adopted = adoptCatalogCosts(order, guides);
  if (adopted.error || adopted.mode === "igual") return "";
  const mix = catalogCostMix(order.lines, adopted.lines);
  const mixed = mix.filled && mix.replaced;
  const verb = mixed ? "Si las copias" : adopted.mode === "anotar" ? "Si las anotas" : "Si las usas";
  const preface = mixed ? `${verb}, anotas lo que falta y reemplazas lo que ya no coincide. ${mix.detail}` : "";
  const scope = skuCostScope(order.status);
  if (scope === "fuera") {
    const hold = accountHoldNote(order.status);
    const body = mixed
      ? `Este pedido sigue fuera. ${hold} El margen estimado y la utilidad no se mueven. El precio y el total guardado no cambian.`
      : `${verb}, este pedido sigue fuera. ${hold} El margen estimado y la utilidad no se mueven. El precio y el total guardado no cambian.`;
    return `${preface} ${body}`.replace(/ +/g, " ").trim();
  }
  if (scope !== "cuentan") return preface.trim();
  const next = { ...order, lines: adopted.lines };
  const after = orderMargin(next);
  const parts: string[] = [];
  if (preface) parts.push(preface);
  if (after !== null) {
    parts.push(
      mixed
        ? `El margen estimado de este pedido ${costShiftPhrase(orderMargin(order), after)}. Este pedido ya cuenta. No es dinero cobrado. El total guardado no cambia.`
        : `${verb}, el margen estimado de este pedido ${costShiftPhrase(orderMargin(order), after)}. Este pedido ya cuenta. No es dinero cobrado. El total guardado no cambia.`,
    );
  }
  if (order.status === "entregado" && order.collected) {
    const profit = orderRealizedMargin(next);
    if (profit !== null) {
      parts.push(
        `La utilidad realizada ${costShiftPhrase(orderRealizedMargin(order), profit)}, con el flete y el recaudo ya anotados. No es un cobro nuevo. El total guardado no cambia.`,
      );
    }
  }
  return parts.join(" ").replace(/ +/g, " ").trim();
}
