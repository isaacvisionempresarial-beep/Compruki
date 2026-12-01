import { AddProductForm, LinesForm } from "@/components/panel/order-panel-forms";
import { formatCop } from "@/lib/format";
import { canEditLines, lineName, type StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";

export function OrderEditorProductsLines({
  order,
  products,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  products: OrderableProduct[];
  canManageOrderMoney: boolean;
}) {
  if (canEditLines(order)) {
    return (
      <>
        <LinesForm order={order} products={products} canManageOrderMoney={canManageOrderMoney} />
        {canManageOrderMoney ? (
          <AddProductForm order={order} products={products} />
        ) : (
          <p className="mt-3 text-sm text-muted">
            Solo el propietario agrega productos a este pedido. No cobra. No es dinero cobrado.
          </p>
        )}
      </>
    );
  }

  return (
    <>
      <ul className="mt-3 space-y-1 text-sm">
        {order.lines.map((line) => (
          <li key={`${line.sku}:${line.variant ?? ""}`}>
            {line.quantity} × {lineName(line)} · precio guardado {formatCop(line.unitPrice * line.quantity)}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs leading-5 text-muted">
        Es el precio guardado en este pedido. Cambiar la ficha después no lo reescribe. No es dinero cobrado.
      </p>
    </>
  );
}
