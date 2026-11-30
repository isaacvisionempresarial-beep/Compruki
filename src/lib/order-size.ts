/** Talla/tamaño pendiente y bloqueo de confirmación. */
import { sizeChoiceLabel, variantFits, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import { needsCatalogCost } from "@/lib/order-costs";
import { canEditLines, needsDepartment } from "@/lib/order-edit-gates";

export type SizeGuide = {
  sku: string;
  variants: string[];
  sizeKind: SizeKind | null;
};

type SizeLine = {
  sku: string;
  title: string;
  variant?: string;
  sizeKind?: SizeKind;
};

type SizeOrder = {
  status: OrderStatus;
  lines: SizeLine[];
};

function sizeGaps(order: Pick<SizeOrder, "lines">, guides: SizeGuide[]) {
  return order.lines.flatMap((line) => {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!guide?.sizeKind || guide.variants.length === 0) return [];
    if (variantFits(guide.variants, line.variant ?? "")) return [];
    return [{ kind: guide.sizeKind, title: line.title, chosen: (line.variant ?? "").trim() }];
  });
}

export function needsSize(order: Pick<SizeOrder, "status" | "lines">, guides: SizeGuide[]) {
  return canEditLines(order) && sizeGaps(order, guides).length > 0;
}

export function readyToConfirm(order: Pick<SizeOrder, "status" | "lines">, guides: SizeGuide[]) {
  return order.status === "pendiente_confirmacion" && !needsSize(order, guides);
}

export function missingSizeQueueNote(order: Pick<SizeOrder, "status" | "lines">, guides: SizeGuide[]) {
  if (!canEditLines(order)) return "";
  const notes = sizeGaps(order, guides)
    .map((gap) => {
      const noun = gap.kind === "tamano" ? "tamaño" : "talla";
      const article = gap.kind === "tamano" ? "el" : "la";
      return gap.chosen ? `${gap.title}: ese ${noun} ya no está.` : `Falta ${article} ${noun} de ${gap.title}.`;
    })
    .join(" ");
  return notes ? `${notes} Confirmar queda bloqueado. El total guardado no cambia.` : "";
}

export function missingSizeNote(order: Pick<SizeOrder, "status" | "lines">, guides: SizeGuide[]) {
  return sizeGaps(order, guides)
    .map((gap) => {
      const noun = gap.kind === "tamano" ? "tamaño" : "talla";
      const article = gap.kind === "tamano" ? "el" : "la";
      if (gap.chosen) {
        const lead = `${article === "el" ? "El" : "La"} ${noun} ${gap.chosen} de ${gap.title} ya no está en la ficha.`;
        const change = article === "el" ? "Cámbialo" : "Cámbiala";
        return canEditLines(order)
          ? `${lead} ${change} antes de confirmar: el texto para Dropi sigue con el anterior.`
          : `${lead} El texto para Dropi sigue con ese nombre.`;
      }
      return canEditLines(order)
        ? `Falta ${article} ${noun} de ${gap.title}. El texto para Dropi no lo lleva y el pedido no se confirma hasta que lo anotes.`
        : `Este pedido no tiene ${article} ${noun} de ${gap.title}. El texto para Dropi no lo lleva.`;
    })
    .join(" ");
}

export function confirmSizeError(order: Pick<SizeOrder, "lines">, guides: SizeGuide[]) {
  const notes = sizeGaps(order, guides).map((gap) => {
    const noun = gap.kind === "tamano" ? "tamaño" : "talla";
    const article = gap.kind === "tamano" ? "el" : "la";
    if (gap.chosen) {
      const lead = `${article === "el" ? "El" : "La"} ${noun} ${gap.chosen} de ${gap.title} ya no está en la ficha.`;
      return `${lead} Elige otro antes de confirmar.`;
    }
    return `Elige ${article} ${noun} de ${gap.title} antes de confirmar.`;
  });
  return notes.length > 0 ? notes.join(" ") : null;
}

export function pendingSizeHolds(orders: SizeOrder[], guides: SizeGuide[]) {
  const counts = new Map<string, { orders: number; kind: SizeKind }>();
  for (const order of orders) {
    if (!canEditLines(order)) continue;
    const seen = new Set<string>();
    for (const line of order.lines) {
      const guide = guides.find((item) => item.sku === line.sku);
      if (!guide?.sizeKind || guide.variants.length === 0 || seen.has(line.sku)) continue;
      if (variantFits(guide.variants, line.variant ?? "")) continue;
      seen.add(line.sku);
      const current = counts.get(line.sku) ?? { orders: 0, kind: guide.sizeKind };
      current.orders += 1;
      counts.set(line.sku, current);
    }
  }
  return counts;
}

export function pendingSizeHoldPhrase(count: number, kind: SizeKind, place: "ficha" | "resultado" = "resultado") {
  const noun = kind === "tamano" ? "el tamaño" : "la talla";
  const lead =
    count === 1
      ? `1 pedido pendiente no se confirma: falta ${noun}.`
      : `${count} pedidos pendientes no se confirman: falta ${noun}.`;
  const tail = place === "ficha" ? "Hasta anotarlo no entra en Rentabilidad." : "Queda fuera de estas cifras.";
  return `${lead} ${tail}`;
}

export function lineName(line: { title: string; variant?: string; sizeKind?: SizeKind }) {
  const choice = sizeChoiceLabel(line.sizeKind, line.variant ?? "");
  return choice ? `${line.title} · ${choice}` : line.title;
}

export function confirmQueueNote(
  order: {
    status: OrderStatus;
    department?: string;
    lines: Array<{
      sku: string;
      title: string;
      variant?: string;
      sizeKind?: SizeKind;
      unitCost?: number;
      unitShipping?: number;
      unitCommissions?: number;
    }>;
  },
  guides: SizeGuide[],
) {
  if (!readyToConfirm(order, guides)) return "";
  const gaps: string[] = [];
  if (needsDepartment(order)) gaps.push("el departamento");
  if (needsCatalogCost(order)) gaps.push("el costo");
  if (gaps.length === 0) return "Se puede confirmar desde la ficha. El total guardado no cambia.";
  if (gaps.length === 1) return `Se puede confirmar. Falta ${gaps[0]}. El total guardado no cambia.`;
  return `Se puede confirmar. Faltan ${gaps.join(" y ")}. El total guardado no cambia.`;
}
