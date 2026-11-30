"use client";

import Link from "next/link";
import { formatCop } from "@/lib/format";
import { runAnalystAction } from "@/server/agent-panel-actions";
import type { AnalystReading } from "@/server/agent-tools";

export function ProfitabilityAnalystPanel({
  products,
  reading = null,
  marginSku = "",
  agentError = null,
  ordersSummary,
}: {
  products: Array<{ sku: string; title: string }>;
  reading?: AnalystReading | null;
  marginSku?: string;
  agentError?: string | null;
  ordersSummary: {
    revenue: number;
    estimatedMargin: number;
    orderCount: number;
    missingCostLines: number;
  };
}) {
  return (
    <section className="elevate-1 mt-4 rounded-[12px] border border-line bg-card px-3 py-2.5" aria-labelledby="ag04-rent">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">AG-04</p>
          <h2 id="ag04-rent" className="text-sm font-semibold">
            Lectura del Analista
          </h2>
          <p className="mt-0.5 text-[11px] text-muted">
            Margen de ficha + pedidos acumulados. Solo lectura; no cambia precios.{" "}
            <Link href="/panel/agentes#analista" className="font-semibold text-accent-strong">
              Tabla completa en Centro
            </Link>
            .
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] sm:grid-cols-4">
          <div>
            <dt className="text-muted">Pedidos</dt>
            <dd className="font-semibold tabular-nums">{ordersSummary.orderCount}</dd>
          </div>
          <div>
            <dt className="text-muted">Margen est.</dt>
            <dd className="font-semibold tabular-nums">{formatCop(ordersSummary.estimatedMargin)}</dd>
          </div>
          <div>
            <dt className="text-muted">Total líneas</dt>
            <dd className="font-semibold tabular-nums">{formatCop(ordersSummary.revenue)}</dd>
          </div>
          <div>
            <dt className="text-muted">Sin costo</dt>
            <dd className="font-semibold tabular-nums">{ordersSummary.missingCostLines}</dd>
          </div>
        </dl>
      </div>

      <form action={runAnalystAction} className="mt-2 flex flex-wrap items-end gap-2">
        <input type="hidden" name="returnTo" value="rentabilidad" />
        <label className="min-w-[12rem] flex-1">
          <span className="mb-0.5 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
            SKU (opcional)
          </span>
          <select
            name="marginSku"
            defaultValue={marginSku}
            className="h-9 w-full rounded-[8px] border border-line bg-canvas px-2 text-[12px] text-ink focus:border-accent focus:outline-none"
          >
            <option value="">Todo el catálogo</option>
            {products.map((product) => (
              <option key={product.sku} value={product.sku}>
                {product.sku} · {product.title}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft"
        >
          Calcular lectura
        </button>
      </form>

      {agentError ? (
        <p role="alert" className="mt-2 text-[12px] font-medium text-danger">
          {agentError}
        </p>
      ) : null}

      {reading ? (
        <div className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
            Lectura · {reading.via === "openai" ? "modelo" : "cifras"}
            {reading.costEstimateCop > 0 ? ` · est. ${reading.costEstimateCop} COP` : ""}
          </p>
          <ul className="mt-1 space-y-1 text-[12px] leading-snug text-ink">
            {reading.bullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
