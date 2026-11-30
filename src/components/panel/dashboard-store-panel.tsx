"use client";

import Link from "next/link";
import { CloseBasisControl, PeriodControl } from "@/components/panel/period-control";
import { OrderListPhrase } from "@/components/panel/dashboard-shared";
import { type Period } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { closePhrase, orderFocusHref, summarizeStoreOrders, type CloseBasis } from "@/lib/store-order";

type StoreSummary = ReturnType<typeof summarizeStoreOrders>;

type StoreStatCard = {
  label: string;
  count: number;
  amount: number;
  hint: string;
  numbers: string[];
};

export function DashboardStorePanel({
  storePeriod,
  basis,
  onPeriodChange,
  onBasisChange,
  storeCards,
  storeSummary,
  periodShift,
  canManageOrderMoney,
}: {
  storePeriod: Period;
  basis: CloseBasis;
  onPeriodChange: (period: Period) => void;
  onBasisChange: (basis: CloseBasis) => void;
  storeCards: StoreStatCard[];
  storeSummary: StoreSummary;
  periodShift: string | null;
  canManageOrderMoney: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="tienda-titulo">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda pública</p>
          <h2 id="tienda-titulo" className="mt-0.5 text-base font-bold leading-6">Pedidos de la tienda</h2>
          <p className="mt-0.5 max-w-2xl text-xs leading-5 text-muted">
            {closePhrase(storePeriod, basis)}.
            {basis === "movidos" ? " El total guardado es el del pedido, no lo cobrado ese día." : ""}
          </p>
        </div>
      </div>
      <div className="elevate-1 mt-2 grid gap-3 rounded-[14px] border border-line bg-card px-3 py-2.5 sm:grid-cols-2 sm:items-center sm:gap-x-5">
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fecha</p>
            <p className="text-[11px] leading-4 text-muted">Creados o movidos.</p>
          </div>
          <CloseBasisControl basis={basis} onChange={onBasisChange} name="base-tienda" wide />
        </div>
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Período</p>
            <p className="text-[11px] leading-4 text-muted">No recorta Por atender ni cobra.</p>
          </div>
          <PeriodControl
            period={storePeriod}
            onChange={onPeriodChange}
            name="periodo-tienda"
            legend="Período de los pedidos de la tienda"
            wide
          />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Totales</p>
          <h3 className="mt-0.5 text-sm font-semibold">Totales guardados</h3>
        </div>
        <p className="text-xs text-muted">Suma del pedido. No es cobro en el sitio.</p>
      </div>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {storeCards.map((card) => (
          <li key={card.label} className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{card.label}</p>
              <p className="text-[11px] text-muted tabular-nums">
                {card.count} {card.count === 1 ? "pedido" : "pedidos"}
              </p>
            </div>
            <p className="mt-1 text-lg leading-5 font-extrabold tracking-tight tabular-nums">{formatCop(card.amount)}</p>
            <p className="mt-0.5 text-[11px] leading-4 text-muted">{card.hint}</p>
            {card.numbers.length > 0 ? (
              <ul className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5 text-sm leading-5">
                {card.numbers.map((number) => (
                  <li key={number}>
                    <Link href={orderFocusHref(number)} className="font-semibold text-accent-strong">
                      {number}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuenta</p>
          <h3 className="mt-0.5 text-sm font-semibold">La cuenta</h3>
        </div>
        <p className="text-xs text-muted">Estimado ≠ utilidad ≠ cobro del sitio.</p>
      </div>
      <dl className="mt-2 grid gap-2 sm:grid-cols-3">
        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Margen estimado</dt>
          <dd className="mt-1 text-base font-extrabold tabular-nums">{formatCop(storeSummary.estimatedMargin.amount)}</dd>
          <dd className="mt-0.5 text-[11px] leading-4 text-muted">
            Confirmados
            <OrderListPhrase numbers={storeSummary.estimatedMargin.numbers} lead=":" />
          </dd>
          {storeSummary.estimatedMargin.missingNumbers.length > 0 ? (
            <dd className="mt-0.5 text-[11px] leading-4 text-muted">
              Sin costo{canManageOrderMoney ? "" : " · propietario"}
              <OrderListPhrase numbers={storeSummary.estimatedMargin.missingNumbers} lead=":" />
            </dd>
          ) : null}
        </div>
        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Utilidad realizada</dt>
          <dd className="mt-1 text-base font-extrabold tabular-nums">{formatCop(storeSummary.realized.amount)}</dd>
          <dd className="mt-0.5 text-[11px] leading-4 text-muted">
            Entregados y cobrados
            <OrderListPhrase numbers={storeSummary.realized.numbers} lead=":" />
          </dd>
          {storeSummary.realized.missingNumbers.length > 0 || storeSummary.returnFreight > 0 || storeSummary.collectionCost > 0 ? (
            <dd className="mt-0.5 space-y-0.5 text-[11px] leading-4 text-muted">
              {storeSummary.realized.missingNumbers.length > 0 ? (
                <span className="block">
                  Cobrado sin costo{canManageOrderMoney ? "" : " · propietario"}
                  <OrderListPhrase numbers={storeSummary.realized.missingNumbers} lead=":" />
                </span>
              ) : null}
              {storeSummary.returnFreight > 0 ? (
                <span className="block">
                  Flete devolución {formatCop(storeSummary.returnFreight)}
                  <OrderListPhrase numbers={storeSummary.returnFreightNumbers} lead="de" />
                </span>
              ) : null}
              {storeSummary.collectionCost > 0 ? (
                <span className="block">
                  Recaudo real {formatCop(storeSummary.collectionCost)}
                  <OrderListPhrase numbers={storeSummary.collectionCostNumbers} lead="de" />
                </span>
              ) : null}
            </dd>
          ) : null}
        </div>
        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Devueltos</dt>
          <dd className="mt-1 text-base font-extrabold tabular-nums">{formatCop(storeSummary.returned.amount)}</dd>
          <dd className="mt-0.5 text-[11px] leading-4 text-muted">
            No entra a la utilidad
            <OrderListPhrase numbers={storeSummary.returned.numbers} lead=":" />
          </dd>
        </div>
      </dl>
      {periodShift ? <p className="mt-2 text-sm leading-5">{periodShift}</p> : null}
    </section>
  );
}