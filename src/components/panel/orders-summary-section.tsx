import { CloseSheet } from "@/components/panel/close-sheet";
import { OrdersSummaryCards } from "@/components/panel/orders-summary-cards";
import type { OrdersSummarySectionProps } from "@/components/panel/orders-summary-section-props";

export function OrdersSummarySection({
  spanOrders,
  orders,
  span,
  basis,
  sizeGuides,
  priceGuides,
  costGuides,
  periodShift,
}: OrdersSummarySectionProps) {
  return (
    <section className="mt-5" aria-labelledby="cifras-periodo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuenta</p>
      <h2 id="cifras-periodo" className="mt-0.5 text-base font-bold">
        Cifras del período
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Siguen el período de arriba. Buscar o filtrar por estado solo cambia la lista de abajo. No cobra ni cambia el
        total guardado.
      </p>
      <OrdersSummaryCards spanOrders={spanOrders} />
      {periodShift ? <p className="mt-3 text-sm leading-5">{periodShift}</p> : null}
      <CloseSheet
        orders={spanOrders}
        rest={orders.filter((order) => !spanOrders.some((shown) => shown.number === order.number))}
        period={span}
        basis={basis}
        guides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        fieldId="cierre-pedidos"
      />
    </section>
  );
}
