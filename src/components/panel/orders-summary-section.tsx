import { CloseSheet } from "@/components/panel/close-sheet";
import {
  countLabel,
  OrderLinks,
  realizedDetail,
  SummaryCard,
} from "@/components/panel/orders-screen-shared";
import { formatCop } from "@/lib/format";
import {
  type CloseBasis,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
  summarizeStoreOrders,
} from "@/lib/store-order";

export function OrdersSummarySection({
  spanOrders,
  orders,
  span,
  basis,
  sizeGuides,
  priceGuides,
  costGuides,
  periodShift,
}: {
  spanOrders: StoreOrder[];
  orders: StoreOrder[];
  span: OrderSpan;
  basis: CloseBasis;
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  periodShift: string | null;
}) {
  const summary = summarizeStoreOrders(spanOrders);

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
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <SummaryCard
          label="Registrados"
          value={formatCop(summary.registered.amount)}
          detail={`${countLabel(summary.registered.count)}. Total guardado.`}
          numbers={summary.registered.numbers}
        />
        <SummaryCard
          label="Confirmados"
          value={formatCop(summary.confirmed.amount)}
          detail={`${countLabel(summary.confirmed.count)}. Total guardado.`}
          numbers={summary.confirmed.numbers}
        />
        <SummaryCard
          label="Entregados"
          value={formatCop(summary.delivered.amount)}
          detail={`${countLabel(summary.delivered.count)}. Total guardado.`}
          numbers={summary.delivered.numbers}
        />
        <SummaryCard
          label="Cobrados"
          value={formatCop(summary.collected.amount)}
          detail={`${countLabel(summary.collected.count)}. Total guardado. No es la utilidad.`}
          numbers={summary.collected.numbers}
        />
        <SummaryCard
          label="Devueltos"
          value={formatCop(summary.returned.amount)}
          detail={`${countLabel(summary.returned.count)}. Total guardado. No entra a la utilidad.`}
          numbers={summary.returned.numbers}
        />
        <SummaryCard
          label="Margen estimado"
          value={formatCop(summary.estimatedMargin.amount)}
          detail="Solo ventas confirmadas, sin incidencia. No es el total guardado."
          numbers={summary.estimatedMargin.numbers}
          extra={
            summary.estimatedMargin.missingNumbers.length > 0 ? (
              <span className="text-xs leading-5 text-muted">
                No suman (sin costo): <OrderLinks numbers={summary.estimatedMargin.missingNumbers} lead=":" />
              </span>
            ) : null
          }
        />
        <SummaryCard
          label="Utilidad realizada"
          value={formatCop(summary.realized.amount)}
          detail={realizedDetail(summary)}
          numbers={summary.realized.numbers}
          extra={
            <span className="space-y-1 text-xs leading-5 text-muted">
              {summary.realized.missingNumbers.length > 0 ? (
                <span className="block">
                  Cobrado sin costo: <OrderLinks numbers={summary.realized.missingNumbers} lead=":" />
                </span>
              ) : null}
              {summary.returnFreight > 0 ? (
                <span className="block">
                  Flete devolución {formatCop(summary.returnFreight)}
                  <OrderLinks numbers={summary.returnFreightNumbers} lead="de" />
                </span>
              ) : null}
              {summary.collectionCost > 0 ? (
                <span className="block">
                  Recaudo real {formatCop(summary.collectionCost)}
                  <OrderLinks numbers={summary.collectionCostNumbers} lead="de" />
                </span>
              ) : null}
            </span>
          }
        />
      </dl>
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
