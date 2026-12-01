import type { OrderStatus } from "@/lib/demo-data";
import {
  adoptSkuCosts,
  costShiftPhrase,
  orderMargin,
  orderRealizedMargin,
  skuCostScope,
  type CostGuide,
} from "@/lib/order-costs";
import { nameList } from "@/lib/order-sku-cost-groups";
import type { SkuCostLine, SkuCostOrder } from "@/lib/order-sku-cost-types";
import { shiftList, shiftSum } from "@/lib/order-sku-cost-notes-preview-shift";

export type CostPreviewOrder = {
  number: string;
  status?: OrderStatus;
  collected?: boolean;
  total?: number;
  actualShipping?: number;
  collectionCost?: number;
  lines: Array<Pick<SkuCostLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions"> & Partial<Pick<SkuCostLine, "quantity" | "title">>>;
};

export function costPreviewParts(orders: CostPreviewOrder[], sku: string, guide: CostGuide, place: string) {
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
