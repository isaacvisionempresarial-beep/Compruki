import { skuCostScope, type CostGuide, type CostOrder } from "@/lib/order-costs-types";
import { adoptCatalogCosts, catalogCostMix } from "@/lib/order-costs-adopt";
import { countedCopyNote } from "@/lib/order-costs-notes-copy-counted";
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
    const body = `${mixed ? "Este" : `${verb}, este`} pedido sigue fuera. ${hold} El margen estimado y la utilidad no se mueven. El precio y el total guardado no cambian.`;
    return `${preface} ${body}`.replace(/ +/g, " ").trim();
  }
  if (scope !== "cuentan") return preface.trim();
  return countedCopyNote(order, adopted.lines, preface, mixed, verb);
}