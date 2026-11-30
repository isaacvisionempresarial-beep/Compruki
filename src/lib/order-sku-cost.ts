/** Notas de costo por SKU / ficha vs pedidos. */
import type { OrderStatus } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { summarizeStoreOrders } from "@/lib/order-close";
import {
  accountHoldNote,
  adoptSkuCosts,
  costShiftPhrase,
  orderMargin,
  orderRealizedMargin,
  readyCostGuide,
  skuCostScope,
  type CostGuide,
  type CostLine,
} from "@/lib/order-costs";
import {
  fichaDrift,
  fichaDriftNote,
  storedSkuLines,
  type StoredSkuLine,
} from "@/lib/order-drift";

export type SkuCostLine = CostLine & {
  quantity?: number;
};

export type SkuCostOrder = {
  number: string;
  status: OrderStatus;
  collected: boolean;
  total: number;
  createdAt: string;
  lines: SkuCostLine[];
  actualShipping?: number;
  collectionCost?: number;
  returnFreight?: number;
  history?: Array<{ at: string; summary: string }>;
};

function nameList(numbers: string[]) {
  if (numbers.length <= 1) return numbers[0] ?? "";
  if (numbers.length === 2) return `${numbers[0]} y ${numbers[1]}`;
  return `${numbers.slice(0, -1).join(", ")} y ${numbers[numbers.length - 1]}`;
}

export function skuCostGroups(
  lines: StoredSkuLine[],
  current: { cost: number; shipping: number; commissions: number },
) {
  const drift = fichaDrift(lines, { price: null, ...current });
  const counted: string[] = [];
  const outside: string[] = [];
  const collected: string[] = [];
  for (const number of drift.costNumbers) {
    const line = lines.find((item) => item.number === number);
    const scope = skuCostScope(line?.status);
    if (scope === "fuera") outside.push(number);
    else if (scope === "cuentan") counted.push(number);
    if (line?.status === "entregado" && line.collected) collected.push(number);
  }
  return { counted, outside, collected };
}

function shiftList(rows: Array<{ number: string; before: number | null; after: number }>, bare: boolean) {
  const parts = rows.map((row) => {
    if (bare && row.before !== null) return `de ${formatCop(row.before)} a ${formatCop(row.after)} en ${row.number}`;
    return `${costShiftPhrase(row.before, row.after)} en ${row.number}`;
  });
  if (parts.length <= 1) return parts[0] ?? "";
  if (parts.length === 2) return `${parts[0]} y ${parts[1]}`;
  return `${parts.slice(0, -1).join(", ")} y ${parts[parts.length - 1]}`;
}

function shiftSum(rows: Array<{ before: number | null; after: number }>, plural: string) {
  if (rows.some((row) => row.before === null)) return "";
  const before = rows.reduce((total, row) => total + (row.before ?? 0), 0);
  const after = rows.reduce((total, row) => total + row.after, 0);
  if (before === after) return ` ${plural}, siguen en ${formatCop(after)}.`;
  return ` ${plural}, pasan de ${formatCop(before)} a ${formatCop(after)}.`;
}

type CostPreviewOrder = {
  number: string;
  status?: OrderStatus;
  collected?: boolean;
  total?: number;
  actualShipping?: number;
  collectionCost?: number;
  lines: Array<Pick<SkuCostLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions"> & Partial<Pick<SkuCostLine, "quantity" | "title">>>;
};

function costPreviewParts(orders: CostPreviewOrder[], sku: string, guide: CostGuide, place: string) {
  const margins: Array<{ number: string; before: number | null; after: number }> = [];
  const open: string[] = [];
  const realized: Array<{ number: string; before: number | null; after: number }> = [];
  const realizedOpen: string[] = [];
  for (const order of orders) {
    if (skuCostScope(order.status) !== "cuentan") continue;
    if (order.lines.some((line) => typeof line.quantity !== "number")) continue;
    const adopted = adoptSkuCosts({ lines: order.lines as SkuCostLine[], total: order.total ?? 0 }, sku, guide);
    if (adopted.error || adopted.mode !== "reemplazar") continue;
    const current = { ...order, total: order.total ?? 0 } as SkuCostOrder;
    const next = { ...order, lines: adopted.lines, total: order.total ?? 0 } as SkuCostOrder;
    const after = orderMargin(next);
    if (after === null) open.push(order.number);
    else margins.push({ number: order.number, before: orderMargin(current), after });
    if (order.status === "entregado" && order.collected) {
      if (typeof order.total !== "number") realizedOpen.push(order.number);
      else {
        const profit = orderRealizedMargin(next);
        if (profit === null) realizedOpen.push(order.number);
        else realized.push({ number: order.number, before: orderRealizedMargin(current), after: profit });
      }
    }
  }
  const countedWhere = place ? ` de ${place}` : "";
  const parts: string[] = [];
  if (margins.length === 1) {
    parts.push(
      `Si copias en los que ya cuentan${countedWhere}, el margen estimado de ${margins[0].number} ${costShiftPhrase(margins[0].before, margins[0].after)}. No es dinero cobrado. El total guardado no cambia.`,
    );
  } else if (margins.length > 1) {
    const everyMove = margins.every((row) => row.before !== null && row.before !== row.after);
    const listed = everyMove ? `pasa ${shiftList(margins, true)}.${shiftSum(margins, "Sumados")}` : `queda así: ${shiftList(margins, false)}.`;
    parts.push(
      `Si copias en los que ya cuentan${countedWhere}, el margen estimado ${listed} No es dinero cobrado. El total guardado no cambia.`,
    );
  }
  if (open.length === 1) {
    parts.push(`${open[0]} no cierra el margen estimado: otra línea no tiene costo, envío o comisiones. El total guardado no cambia.`);
  } else if (open.length > 1) {
    parts.push(`${nameList(open)} no cierran el margen estimado: otra línea no tiene costo, envío o comisiones. El total guardado no cambia.`);
  }
  if (realized.length === 1) {
    parts.push(
      `${realized[0].number} ya está cobrado. Si copias, su utilidad realizada ${costShiftPhrase(realized[0].before, realized[0].after)}, con el flete y el recaudo ya anotados. No es un cobro nuevo. El total guardado no cambia.`,
    );
  } else if (realized.length > 1) {
    const everyMove = realized.every((row) => row.before !== null && row.before !== row.after);
    const listed = everyMove ? `pasa ${shiftList(realized, true)}.${shiftSum(realized, "Sumadas")}` : `queda así: ${shiftList(realized, false)}.`;
    parts.push(
      `${nameList(realized.map((row) => row.number))} ya están cobrados. Si copias, la utilidad realizada ${listed} No es un cobro nuevo. El total guardado no cambia.`,
    );
  }
  if (realizedOpen.length === 1) {
    parts.push(`${realizedOpen[0]} ya está cobrado, pero la utilidad realizada no cierra: falta el costo de otra línea. No es un cobro nuevo. El total guardado no cambia.`);
  } else if (realizedOpen.length > 1) {
    parts.push(
      `${nameList(realizedOpen)} ya están cobrados, pero la utilidad realizada no cierra: falta el costo de otra línea. No es un cobro nuevo. El total guardado no cambia.`,
    );
  }
  return parts;
}

function countedCostShift(orders: SkuCostOrder[], guides: CostGuide[]) {
  const ready = guides.filter((guide) => readyCostGuide(guide));
  if (ready.length === 0 || orders.length === 0) return null;
  let touchedCollected = false;
  let touched = 0;
  const nextOrders = orders.map((order) => {
    if (skuCostScope(order.status) !== "cuentan") return order;
    let lines = order.lines;
    let changed = false;
    for (const guide of ready) {
      const adopted = adoptSkuCosts({ lines, total: order.total }, guide.sku, guide);
      if (adopted.mode === "reemplazar") {
        lines = adopted.lines;
        changed = true;
      }
    }
    if (!changed) return order;
    touched += 1;
    if (order.status === "entregado" && order.collected) touchedCollected = true;
    return { ...order, lines, total: order.total };
  });
  if (touched === 0) return null;
  const before = summarizeStoreOrders(orders);
  const after = summarizeStoreOrders(nextOrders);
  return {
    touchedCollected,
    marginBefore: before.estimatedMargin.amount,
    marginAfter: after.estimatedMargin.amount,
    realizedBefore: before.realized.amount,
    realizedAfter: after.realized.amount,
  };
}

export function periodCostShiftNote(orders: SkuCostOrder[], guides: CostGuide[], place = "", rest: SkuCostOrder[] = []) {
  const here = countedCostShift(orders, guides);
  const away = place ? countedCostShift(rest, guides) : null;
  if (!here && !away) return "";
  const where = place ? ` de ${place}` : "";
  const held = "No suma pendientes, cancelados, en incidencia ni devueltos.";
  const parts: string[] = [];
  if (here) {
    parts.push(
      `Si copias el costo de hoy de cada ficha en los que ya cuentan${where}, el margen estimado ${costShiftPhrase(here.marginBefore, here.marginAfter)}. No es dinero cobrado. El total guardado no cambia. ${held}`,
    );
    if (here.touchedCollected) {
      parts.push(
        `La utilidad realizada ${costShiftPhrase(here.realizedBefore, here.realizedAfter)}. No es un cobro nuevo. El total guardado no cambia.`,
      );
    }
  }
  if (away && place) {
    parts.push(
      `Fuera de ${place}, el margen estimado ${costShiftPhrase(away.marginBefore, away.marginAfter)}. La ficha también copia esos pedidos. Esta vista no guarda el costo. ${held}`,
    );
    if (away.touchedCollected) {
      parts.push(
        `Fuera de ${place}, la utilidad realizada ${costShiftPhrase(away.realizedBefore, away.realizedAfter)}. No es un cobro nuevo. El total guardado no cambia.`,
      );
    }
  }
  return parts.join(" ");
}

export function skuCostPreviewNote(orders: CostPreviewOrder[], sku: string, guide: CostGuide, place = "", rest: CostPreviewOrder[] = []) {
  if (!readyCostGuide(guide)) return "";
  const parts = costPreviewParts(orders, sku, guide, place);
  if (!place) return parts.join(" ");
  const away = costPreviewParts(rest, sku, guide, "");
  if (parts.length === 0 && away.length === 0) return "";
  if (away.length === 0) parts.push("Esta vista no guarda el costo.");
  else parts.push(`Fuera de ${place}: ${away.join(" ")} La ficha también copia esos pedidos. Esta vista no guarda el costo.`);
  return parts.join(" ");
}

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

export function skuCostGroupNote(groups: { counted: string[]; outside: string[]; collected: string[] }) {
  const parts: string[] = [];
  if (groups.counted.length === 1) {
    parts.push(`${groups.counted[0]} ya cuenta. Si copias el costo de hoy, su margen estimado pasa a usarlo. El total guardado no cambia.`);
  } else if (groups.counted.length > 1) {
    parts.push(`${nameList(groups.counted)} ya cuentan. Si copias el costo de hoy, su margen estimado pasa a usarlo. El total guardado no cambia.`);
  }
  if (groups.collected.length === 1) {
    parts.push(`${groups.collected[0]} ya está cobrado. La utilidad pasa a usar el costo de hoy. No es un cobro nuevo. El total guardado no cambia.`);
  } else if (groups.collected.length > 1) {
    parts.push(`${nameList(groups.collected)} ya están cobrados. La utilidad pasa a usar el costo de hoy. No es un cobro nuevo. El total guardado no cambia.`);
  }
  if (groups.outside.length === 1) {
    parts.push(`${groups.outside[0]} sigue fuera de la cuenta. Copiar el costo no lo mete al margen ni a la utilidad.`);
  } else if (groups.outside.length > 1) {
    parts.push(`${nameList(groups.outside)} siguen fuera de la cuenta. Copiar el costo no los mete al margen ni a la utilidad.`);
  }
  return parts.join(" ");
}

export function catalogDriftText(
  products: Array<{ sku: string; title: string; price: number; cost: number; shipping: number; commissions: number }>,
  orders: Array<{
    number: string;
    status?: OrderStatus;
    collected?: boolean;
    lines: Array<Pick<SkuCostLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">>;
  }>,
) {
  const blocks: string[] = [];
  for (const product of products) {
    const drift = fichaDrift(storedSkuLines(orders, product.sku), {
      price: product.price,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    const note = fichaDriftNote(drift, product.price);
    if (!note) continue;
    const numbers = [...new Set([...drift.priceNumbers, ...drift.costNumbers])];
    const plan = skuCostGroupNote(
      skuCostGroups(storedSkuLines(orders, product.sku), {
        cost: product.cost,
        shipping: product.shipping,
        commissions: product.commissions,
      }),
    );
    const preview = skuCostPreviewNote(orders, product.sku, {
      sku: product.sku,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    const outsideCopy = outsideCostCopyNote(storedSkuLines(orders, product.sku), {
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    blocks.push(
      product.title + " (" + product.sku + ")",
      note,
      ...(plan ? [plan] : []),
      ...(preview ? [preview] : []),
      ...(outsideCopy ? [outsideCopy] : []),
      numbers.length > 0 ? "Pedidos: " + numbers.join(", ") + "." : "",
    );
  }
  if (blocks.length === 0) return "";
  return [
    "Fichas con otro precio o costo guardado",
    "Copiar este texto no cobra, no reescribe los pedidos y no cambia el total guardado. Si el costo guardado es otro, la ficha tiene un botón para los que ya cuentan y otro para los que siguen fuera. Esta lista no lo guarda. Si aparece un margen, es el que quedaría en los que ya cuentan. El precio del pedido no cambia.",
    "Un pedido pendiente o cancelado no entra al margen ni a la utilidad. En incidencia no suma como venta confirmada. Devuelto, el total guardado no entra a la utilidad.",
    "",
    ...blocks,
    "",
    "Guardar la ficha no reescribe lo guardado. No es dinero cobrado.",
  ]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

