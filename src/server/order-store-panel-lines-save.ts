import { bogotaNow } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { orderTotal, validateLineEdits, type LineEdit, type StoreOrder } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";
import {
  lineMoneyTouched,
  orderLinesSaveLead,
} from "@/server/order-store-panel-lines-save-summary";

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
  const lead = orderLinesSaveLead(current, lines, drafts);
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
