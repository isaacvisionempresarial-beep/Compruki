"use client";

import { OrdersScreenPeriodControls } from "@/components/panel/orders-screen-period-controls";
import { spanPhrase, type CloseBasis, type OrderSpan, type StoreOrder } from "@/lib/store-order";

export function OrdersScreenPeriod({
  orders,
  today,
  span,
  setSpan,
  basis,
  setBasis,
}: {
  orders: StoreOrder[];
  today: string;
  span: OrderSpan;
  setSpan: (span: OrderSpan) => void;
  basis: CloseBasis;
  setBasis: (basis: CloseBasis) => void;
}) {
  return (
    <OrdersScreenPeriodControls
      orders={orders}
      today={today}
      span={span}
      setSpan={setSpan}
      basis={basis}
      setBasis={setBasis}
    />
  );
}

export function OrdersScreenIntro({ span, basis }: { span: OrderSpan; basis: CloseBasis }) {
  return (
    <p className="mt-0.5 text-sm text-muted">
      {span === "todo"
        ? "Tienda pública. Las cifras y la lista son de todos los pedidos. La cola Por atender tampoco se recorta. Dropi no está conectado."
        : basis === "movidos"
          ? `Tienda pública. Las cifras y la lista son pedidos con un movimiento en ${spanPhrase(span)}, aunque se hayan creado antes. El total guardado es el del pedido, no lo cobrado ese día. La cola Por atender no se recorta. Dropi no está conectado.`
          : `Tienda pública. Las cifras y la lista son de los creados en ${spanPhrase(span)}. La cola Por atender sigue con los que esperan, aunque sean de otro día. Dropi no está conectado.`}
    </p>
  );
}
