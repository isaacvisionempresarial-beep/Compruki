import { summarizeStoreOrders } from "@/lib/order-close";
import { adoptSkuCosts, costShiftPhrase, readyCostGuide, skuCostScope, type CostGuide } from "@/lib/order-costs";
import type { SkuCostOrder } from "@/lib/order-sku-cost-types";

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