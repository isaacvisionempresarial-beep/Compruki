import { bogotaNow, sizeChoiceLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { orderTotal, validateLineEdits, type LineEdit, type StoreOrder } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

function lineMoneyTouched(lines: StoreOrder["lines"], drafts: LineEdit[]) {
  if (drafts.length !== lines.length) return true;
  return drafts.some((draft) => {
    const previous = lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === draft.variant.trim());
    return previous !== undefined && previous.quantity !== draft.quantity;
  });
}

export async function saveOrderLines(
  id: string,
  drafts: LineEdit[],
  actorName: string,
  options?: { restrictMoney?: boolean },
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };

  const products = await listProducts();
  const checked = validateLineEdits(current, drafts, (sku) => {
    const product = products.find((item) => item.sku === sku);
    return product ? { variants: product.variants, sizeKind: product.sizeKind } : null;
  });
  if (checked.error || !checked.lines) return { error: checked.error ?? "Revisa las cantidades.", order: null };
  const lines = checked.lines;
  if (options?.restrictMoney && lineMoneyTouched(current.lines, drafts)) {
    return { error: "Solo el propietario puede cambiar la cantidad o quitar productos.", order: null };
  }
  const same =
    current.lines.length === lines.length &&
    current.lines.every(
      (line, index) =>
        line.sku === lines[index]?.sku &&
        (line.variant ?? "") === (lines[index]?.variant ?? "") &&
        (line.sizeKind ?? "") === (lines[index]?.sizeKind ?? "") &&
        line.quantity === lines[index]?.quantity,
    );
  if (same) return { error: null, order: current };

  const total = orderTotal(lines);
  const removed = current.lines.length - lines.length;
  const changedQuantity = drafts.some((draft) => {
    const previous = current.lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === draft.variant.trim());
    return previous !== undefined && previous.quantity !== draft.quantity;
  });
  const sizeChanges = drafts.flatMap((draft) => {
    const next = (draft.nextVariant ?? draft.variant).trim();
    if (next === draft.variant.trim()) return [];
    const line = lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === next);
    return line ? [line] : [];
  });
  const lead =
    removed > 0 && (changedQuantity || sizeChanges.length > 0)
      ? "Actualizó los productos del pedido."
      : removed > 0
        ? removed === 1
          ? "Quitó un producto del pedido."
          : "Quitó productos del pedido."
        : changedQuantity
          ? sizeChanges.length > 0
            ? "Actualizó los productos del pedido."
            : "Actualizó las cantidades del pedido."
          : sizeChanges.length === 1
            ? `Cambió ${sizeChanges[0].sizeKind === "tamano" ? "el tamaño" : "la talla"} de ${sizeChanges[0].title}: quedó ${sizeChoiceLabel(sizeChanges[0].sizeKind, sizeChanges[0].variant ?? "")}.`
            : "Actualizó las tallas o tamaños del pedido.";
  const order: StoreOrder = {
    ...current,
    lines,
    total,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: `${lead} ${total === current.total ? "El total guardado no cambió." : `El total guardado quedó en ${formatCop(total)}.`} No es dinero cobrado. El precio guardado de cada línea que sigue no cambió. El catálogo no cambió. Dropi no está conectado: no se entera desde aquí.`,
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}