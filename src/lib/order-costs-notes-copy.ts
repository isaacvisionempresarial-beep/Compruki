import type { CostGuide, CostOrder } from "@/lib/order-costs-types";
import { skuCostScope } from "@/lib/order-costs-types";
import { adoptCatalogCosts, catalogCostMix } from "@/lib/order-costs-adopt";
import { costShiftPhrase, orderMargin, orderRealizedMargin } from "@/lib/order-costs-margin";
import { accountHoldNote } from "@/lib/order-costs-notes-summaries";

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