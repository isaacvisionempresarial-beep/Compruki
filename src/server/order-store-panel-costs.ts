import { bogotaNow } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import {
  adoptCatalogCosts,
  adoptSkuCosts,
  catalogCostSummary,
  collectionAmountSummary,
  shippingClearedSummary,
  skuCostScope,
  type StoreOrder,
} from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

function invalidPesos(value: number | null) {
  return value !== null && (!Number.isInteger(value) || value < 0 || value > 5_000_000);
}

export async function applyCatalogCosts(id: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null, saved: false };

  const products = await listProducts();
  const adopted = adoptCatalogCosts(
    current,
    products.map((product) => ({
      sku: product.sku,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    })),
  );
  if (adopted.error) return { error: adopted.error, order: null, saved: false };
  if (adopted.mode === "igual") return { error: null, order: current, saved: false };

  const order: StoreOrder = {
    ...current,
    lines: adopted.lines,
    total: current.total,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: catalogCostSummary(adopted.mode, current, adopted.lines),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order, saved: true };
}

export async function applySkuCatalogCosts(sku: string, actorName: string, scope: "cuentan" | "fuera") {
  const needle = sku.trim().toUpperCase();
  if (scope !== "cuentan" && scope !== "fuera") return { error: "Elige si copias los que ya cuentan o los que siguen fuera.", saved: 0 };
  if (!needle) return { error: "Falta el SKU.", saved: 0 };
  const product = (await listProducts()).find((item) => item.sku === needle);
  if (!product) return { error: "No encontré esa ficha.", saved: 0 };
  const guide = { sku: product.sku, cost: product.cost, shipping: product.shipping, commissions: product.commissions };
  const orders = await readOrders();
  const plans = orders.map((current) => ({ current, adopted: adoptSkuCosts(current, needle, guide) }));
  const blocked = plans.find((plan) => plan.adopted.error);
  if (blocked?.adopted.error) return { error: blocked.adopted.error, saved: 0 };
  let saved = 0;
  const next = plans.map(({ current, adopted }) => {
    if (adopted.mode !== "reemplazar" || skuCostScope(current.status) !== scope) return current;
    saved += 1;
    const summary =
      scope === "cuentan"
        ? "Desde la ficha, reemplazó el costo guardado con las cifras de hoy en un pedido que ya cuenta. El precio del pedido no cambió. El total guardado no cambió. No es dinero cobrado."
        : "Desde la ficha, reemplazó el costo guardado con las cifras de hoy. El pedido sigue fuera de la cuenta. El precio no cambió. El total guardado no cambió. No es dinero cobrado.";
    return {
      ...current,
      lines: adopted.lines,
      total: current.total,
      history: [
        {
          id: newHistoryEventId(),
          at: bogotaNow(),
          actorName,
          summary,
        },
        ...current.history,
      ],
    };
  });
  if (saved === 0) return { error: null, saved: 0 };
  await writeOrders(next);
  return { error: null, saved };
}

export async function saveFreight(
  id: string,
  input: { actualShipping: number | null; returnFreight: number | null; collectionCost: number | null },
  actorName: string,
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "entregado" && current.status !== "devuelto") {
    return { error: "El flete se anota cuando el pedido está entregado o devuelto.", order: null };
  }
  if (invalidPesos(input.actualShipping) || invalidPesos(input.returnFreight)) {
    return { error: "Escribe el flete en pesos, sin centavos, hasta $5.000.000.", order: null };
  }
  if (invalidPesos(input.collectionCost)) {
    return { error: "Escribe el recaudo en pesos, sin centavos, hasta $5.000.000.", order: null };
  }

  const next: StoreOrder = { ...current };
  const notes: string[] = [];

  if (current.status === "entregado" && input.actualShipping !== (current.actualShipping ?? null)) {
    if (input.actualShipping === null) {
      delete next.actualShipping;
      notes.push(shippingClearedSummary(next));
    } else {
      next.actualShipping = input.actualShipping;
      notes.push(`Anotó el flete real del envío en ${formatCop(input.actualShipping)}.`);
    }
  }

  if (current.status === "entregado" && current.collected && input.collectionCost !== (current.collectionCost ?? null)) {
    if (input.collectionCost === null) {
      delete next.collectionCost;
      notes.push(collectionAmountSummary(next, null));
    } else {
      next.collectionCost = input.collectionCost;
      notes.push(collectionAmountSummary(next, input.collectionCost));
    }
  }

  if (current.status === "devuelto" && input.returnFreight !== (current.returnFreight ?? null)) {
    if (input.returnFreight === null) {
      delete next.returnFreight;
      notes.push("Quitó el flete de la devolución.");
    } else {
      next.returnFreight = input.returnFreight;
      notes.push(`Anotó el flete de la devolución en ${formatCop(input.returnFreight)}. Resta de la utilidad realizada.`);
    }
  }

  if (notes.length === 0) return { error: null, order: current };

  const order: StoreOrder = {
    ...next,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: `${notes.join(" ")} El total guardado no cambió. No es dinero cobrado.`,
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
