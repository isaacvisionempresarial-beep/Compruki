import Link from "next/link";

export function AgentsScreenStoreSummaryNav() {
  return (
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
  );
}
