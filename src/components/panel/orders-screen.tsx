"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { OrdersAttentionSection } from "@/components/panel/orders-attention-section";
import { DispatchSheet } from "@/components/panel/orders-dispatch-sheet";
import { OrdersListSection } from "@/components/panel/orders-list-section";
import { OrdersScreenIntro, OrdersScreenPeriod } from "@/components/panel/orders-screen-period";
import { matchesOrder } from "@/components/panel/orders-screen-shared";
import { OrdersSummarySection } from "@/components/panel/orders-summary-section";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { STATUS_SEQUENCE, type OrderStatus } from "@/lib/demo-data";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";
import {
  orderFocusHref,
  ordersInSpan,
  periodCostShiftNote,
  syncSectionHref,
  type CloseBasis,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export { OrderEditor } from "@/components/panel/order-editor";

export function OrdersScreen({
  orders,
  sizeGuides,
  priceGuides = [],
  costGuides = [],
  canManageOrderMoney = false,
  today,
}: {
  orders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  canManageOrderMoney?: boolean;
  today: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<OrderStatus | "todos">("todos");
  const [span, setSpan] = useState<OrderSpan>("todo");
  const [basis, setBasis] = useState<CloseBasis>("creados");
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const spanOrders = useMemo(
    () => ordersInSpan(orders, span, today, basis),
    [orders, span, today, basis],
  );
  const periodShift = useMemo(() => {
    const seen = new Set(spanOrders.map((order) => order.number));
    return periodCostShiftNote(
      spanOrders,
      costGuides,
      span === "todo" ? "" : "este período",
      span === "todo" ? [] : orders.filter((order) => !seen.has(order.number)),
    );
  }, [costGuides, orders, span, spanOrders]);
  const searched = useMemo(
    () =>
      spanOrders.filter((order) => matchesOrder(order, query, sizeGuides, priceGuides, costGuides)),
    [spanOrders, query, sizeGuides, priceGuides, costGuides],
  );
  const present = STATUS_SEQUENCE.filter((item) => spanOrders.some((order) => order.status === item));
  const visible = searched.filter((order) => status === "todos" || order.status === status);

  useEffect(() => {
    function focusFromHash() {
      const prefix = "pedido-";
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash.startsWith(prefix)) return;
      const number = decodeURIComponent(hash.slice(prefix.length));
      router.replace(orderFocusHref(number));
    }
    focusFromHash();
    window.addEventListener("hashchange", focusFromHash);
    return () => window.removeEventListener("hashchange", focusFromHash);
  }, [router]);

  usePanelSectionHash(["por-atender"]);

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Pedidos recibidos</h1>
      <OrdersScreenIntro span={span} basis={basis} />
      <OrdersScreenPeriod orders={orders} today={today} span={span} setSpan={setSpan} basis={basis} setBasis={setBasis} />
      <p className="mt-2 text-xs leading-5 text-muted">
        Dropi no está conectado. El número se anota en Sincronización. El total guardado no cambia.
      </p>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link
          href={syncSectionHref("sync-crear")}
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Abrir sincronización
        </Link>
      </nav>

      <OrdersSummarySection
        spanOrders={spanOrders}
        orders={orders}
        span={span}
        basis={basis}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        periodShift={periodShift}
      />

      <OrdersAttentionSection
        orders={orders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />

      {orders.length === 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">Todavía no entra ningún pedido de la tienda.</p>
        </div>
      ) : (
        <>
          <DispatchSheet orders={spanOrders} moved={span !== "todo" && basis === "movidos"} />
          <OrdersListSection
            span={span}
            basis={basis}
            status={status}
            setStatus={setStatus}
            query={query}
            searched={searched}
            present={present}
            visible={visible}
            sizeGuides={sizeGuides}
            priceGuides={priceGuides}
            costGuides={costGuides}
            canManageOrderMoney={canManageOrderMoney}
          />
        </>
      )}
    </div>
  );
}