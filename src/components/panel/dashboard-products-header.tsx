import Link from "next/link";

export function DashboardProductsHeader({ productCount }: { productCount: number }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
        <h2 id="por-producto" className="mt-0.5 text-base font-bold">
          Por producto ({productCount})
        </h2>
        <p className="mt-0.5 text-xs text-muted">Mismo período y fecha que las cifras de arriba.</p>
      </div>
      <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link
          href="/panel/rentabilidad"
          className="inline-flex h-8 items-center rounded-[10px] border border-line bg-canvas px-2.5 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Rentabilidad
        </Link>
      </nav>
    </div>
  );
}
