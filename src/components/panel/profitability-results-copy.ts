import { formatCop } from "@/lib/format";
import type { ProductSource, SizeCount } from "@/lib/store-order";

export const profitabilityResultGrid = "md:grid-cols-[minmax(0,1.5fr)_8.75rem_8.75rem_8.75rem]";

export function sourceNote(source: ProductSource) {
  const base = source.returned
    ? "Sale del margen y de la utilidad."
    : source.realized && source.missingCost
      ? "Sin costo guardado, no entra el monto en la utilidad."
      : source.realized
        ? "Entra en el margen estimado y en la utilidad realizada."
        : source.missingCost
          ? "Sin costo guardado, no suma margen."
          : "Entra en el margen estimado. Todavía no está en la utilidad realizada.";
  return `${base} No es dinero cobrado ni el total guardado.`;
}

export function sizeCountPhrase(size: SizeCount) {
  const parts: string[] = [];
  if (size.confirmedUnits === 1) parts.push("1 confirmada");
  else if (size.confirmedUnits > 1) parts.push(`${size.confirmedUnits} confirmadas`);
  if (size.returnedUnits === 1) parts.push("1 devuelta");
  else if (size.returnedUnits > 1) parts.push(`${size.returnedUnits} devueltas`);
  return parts.join(" · ");
}

export function unitLabel(count: number) {
  return count === 1 ? "1 unidad" : `${count} unidades`;
}

export function confirmedLabel(count: number) {
  return count === 1 ? "1 unidad confirmada" : `${count} unidades confirmadas`;
}

export function realizedLabel(count: number) {
  return count === 1 ? "1 unidad entregada y cobrada" : `${count} unidades entregadas y cobradas`;
}

export function figureValue(units: number, missing: number, amount: number) {
  if (units > 0 && missing === units) return "Sin costo guardado";
  return formatCop(amount);
}