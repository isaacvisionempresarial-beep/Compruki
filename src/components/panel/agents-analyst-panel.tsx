import Link from "next/link";
import { formatCop } from "@/lib/format";
import { MoneyStat, pct, Stat } from "@/components/panel/agents-screen-shared";
import { runAnalystAction } from "@/server/agent-panel-actions";
import type { AnalystReading, AnalystToolkit } from "@/server/agent-tools";

export function AgentsAnalystPanel({
  analyst,
  analystReading,
  marginSku,
  explorerQuery,
  explorerCategory,
  creatorSku,
  enabled,
  canApproveCatalog,
}: {
  analyst: AnalystToolkit;
  analystReading: AnalystReading | null;
  marginSku: string;
  explorerQuery: string;
  explorerCategory: string;
  creatorSku: string;
  enabled: boolean;
  canApproveCatalog: boolean;
}) {
  return (
    <section className="mt-6" aria-labelledby="analista">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Margen</p>
      <h2 id="analista" className="mt-0.5 text-base font-bold">
        Analista de rentabilidad
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-04: cifras locales siempre; si OpenAI responde, añade una lectura corta. También en{" "}
        <Link href="/panel/rentabilidad" className="font-semibold text-accent-strong">
          Rentabilidad
        </Link>
        . «Calcular» solo lee y deja corrida auditable: no cambia el precio
        {canApproveCatalog ? "" : " (lo guarda el propietario)"} ni el costo del pedido. No es utilidad realizada.
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canApproveCatalog
            ? "AG-04 está apagado. Actívalo en Presupuesto y activación."
            : "AG-04 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}

      <form
        action={runAnalystAction}
        className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_auto]"
      >
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-2">Calcular</p>
        {explorerQuery ? <input type="hidden" name="q" value={explorerQuery} /> : null}
        {explorerCategory ? <input type="hidden" name="categoria" value={explorerCategory} /> : null}
        {creatorSku ? <input type="hidden" name="sku" value={creatorSku} /> : null}
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">SKU (opcional)</span>
          <input
            name="marginSku"
            disabled={!enabled}
            defaultValue={marginSku}
            placeholder="Vacío = todos los productos"
            className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
          />
        </label>
        <nav aria-label="Consulta" className="flex flex-wrap items-end gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
          <button
            type="submit"
            disabled={!enabled}
            className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
          >
            Calcular
          </button>
        </nav>
      </form>

      {analystReading ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lectura</p>
          <h3 className="mt-0.5 text-sm font-semibold">
            Vista previa · fuente {analystReading.via === "openai" ? "OpenAI" : "cifras"}
            {analystReading.costEstimateCop > 0
              ? ` · costo est. ${analystReading.costEstimateCop} COP`
              : ""}
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm text-muted">
            {analystReading.bullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Acumulado</p>
        <h3 className="mt-0.5 text-sm font-semibold">Pedidos acumulados</h3>
        <p className="mt-1 text-xs leading-5 text-muted">
          El total de líneas suma lo guardado en cada línea, de todos los pedidos. No es dinero cobrado. El margen
          estimado no es utilidad realizada.
        </p>
        <dl className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MoneyStat label="Total de líneas" value={analyst.orders.revenue} />
          <MoneyStat label="Margen estimado" value={analyst.orders.estimatedMargin} />
          <Stat label="Pedidos" value={analyst.orders.orderCount} />
          <Stat label="Líneas sin costo" value={analyst.orders.missingCostLines} />
        </dl>
        {!canApproveCatalog && analyst.orders.missingCostLines > 0 ? (
          <p className="mt-2 text-xs leading-5 text-muted">Esas líneas las copia el propietario desde la ficha.</p>
        ) : null}
      </div>

      <p className="mt-3 text-xs leading-5 text-muted">
        −10 % y +10 % leen el precio de la ficha. Calcular no lo guarda
        {canApproveCatalog ? "." : ". El precio lo guarda el propietario."} El precio y el margen de la tabla son de
        la ficha. No son un pedido ni dinero cobrado.
      </p>
      <div className="mt-2 overflow-x-auto rounded-[14px] border border-line bg-card">
        <table className="min-w-full text-left text-sm">
          <caption className="sr-only">Margen estimado por producto</caption>
          <thead className="border-b border-line text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
            <tr>
              <th className="px-3 py-2">Producto</th>
              <th className="px-3 py-2">Precio ficha</th>
              <th className="px-3 py-2">Margen est.</th>
              <th className="px-3 py-2">−10 %</th>
              <th className="px-3 py-2">+10 %</th>
            </tr>
          </thead>
          <tbody>
            {analyst.scenarios.map((row) => {
              const down = row.scenarios[0];
              const up = row.scenarios[2];
              return (
                <tr key={row.sku} className="border-b border-line last:border-0">
                  <td className="px-3 py-2">
                    <span className="font-semibold">{row.title}</span>
                    <span className="mt-0.5 block text-xs text-muted">{row.sku}</span>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">{formatCop(row.base.price)}</td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    {formatCop(row.base.margin)}
                    {row.base.marginRate !== null ? (
                      <span className="mt-0.5 block text-xs text-muted">{pct(row.base.marginRate)}</span>
                    ) : null}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-muted">
                    {down ? formatCop(down.margin) : "—"}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-muted">{up ? formatCop(up.margin) : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
