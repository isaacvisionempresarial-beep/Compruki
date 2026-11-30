import type { OrderStatus } from "@/lib/demo-data";
import type { CostGuide, CostLine, CostOrder } from "@/lib/order-costs-types";
import { lineNeedsCatalogCost, skuCostScope } from "@/lib/order-costs-types";
import { orderMargin, orderRealizedMargin } from "@/lib/order-costs-margin";
import { formatCop } from "@/lib/format";

export function needsCatalogCost(order: {
  lines: Array<Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions"> & { title?: string }>;
}) {
  return order.lines.some(lineNeedsCatalogCost);
}

export function collectedWithoutCost(order: {
  status: OrderStatus;
  collected: boolean;
  lines: CostLine[];
}) {
  return order.status === "entregado" && order.collected && needsCatalogCost(order);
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