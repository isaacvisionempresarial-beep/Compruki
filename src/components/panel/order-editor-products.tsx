import {
  AddProductForm,
  CatalogCostForm,
  FreightForm,
  LinesForm,
} from "@/components/panel/order-panel-forms";
import { formatCop } from "@/lib/format";
import {
  canEditLines,
  lineName,
  orderPriceStayNote,
  payableTotalLabel,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";

export function OrderEditorProducts({
  order,
  products,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  products: OrderableProduct[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  const priceStay = orderPriceStayNote(order, priceGuides);

  return (
    <section
      className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="pedido-productos"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Líneas</p>
      <h2 id="pedido-productos" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Productos
      </h2>
      {canEditLines(order) ? (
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
      ) : (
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
      )}
      {priceStay ? <p className="mt-2 text-sm leading-5 text-warning">{priceStay}</p> : null}
      <p className="mt-2 text-sm font-extrabold tabular-nums">
        {payableTotalLabel(order.status)} {formatCop(order.total)}
      </p>
      <CatalogCostForm order={order} guides={costGuides} canManageOrderMoney={canManageOrderMoney} />
      <FreightForm order={order} canManageOrderMoney={canManageOrderMoney} />
    </section>
  );
}
