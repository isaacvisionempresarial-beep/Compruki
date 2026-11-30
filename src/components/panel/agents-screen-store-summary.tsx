import Link from "next/link";
import { Stat } from "@/components/panel/agents-screen-shared";
import type { AgentCenterView } from "@/server/agent-gateway";

export function AgentsScreenStoreSummary({
  storeSummary,
}: {
  storeSummary: AgentCenterView["storeSummary"];
}) {
  return (
    <>
      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cifras</p>

      <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" aria-labelledby="resumen-tienda">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Local</p>
        <h2 id="resumen-tienda" className="mt-0.5 text-sm font-semibold">
          Resumen determinista de la tienda
        </h2>
        <p className="mt-1 text-sm text-muted">Cifras del catálogo y pedidos locales. No pasan por un modelo.</p>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Publicados" value={storeSummary.publishedProducts} />
          <Stat label="Disponibles" value={storeSummary.availableProducts} />
          <Stat label="Pedidos abiertos" value={storeSummary.openOrders} />
          <Stat label="Pendiente confirmación" value={storeSummary.pendingConfirmation} />
        </dl>
        <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          <Link
            href="/panel/catalogo"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Ir al catálogo
          </Link>
          <Link
            href="/panel/pedidos"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Ir a pedidos
          </Link>
          <Link
            href="/panel/conexiones"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Ver conexiones
          </Link>
        </nav>
      </section>
    </>
  );
}