import Link from "next/link";

export function CatalogScreenHeader({
  productCount,
  canManageCommerce,
}: {
  productCount: number;
  canManageCommerce: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
        <h1 className="mt-0.5 text-[22px] leading-7 font-extrabold tracking-tight">Catálogo</h1>
        <p className="mt-0.5 text-xs text-muted">
          {productCount === 1 ? "1 ficha" : `${productCount} fichas`}
          {" · "}precio y margen de cada producto
          {!canManageCommerce ? " · alta solo propietario" : null}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {canManageCommerce ? (
          <Link
            href="/panel/catalogo/nuevo"
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
          >
            Nuevo producto
          </Link>
        ) : null}
        <Link
          href="/panel/rentabilidad"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Rentabilidad
        </Link>
        <button
          type="button"
          disabled
          title="Cuando Dropi esté autorizado"
          className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] bg-subtle px-3 text-sm font-semibold text-muted"
        >
          Importar Dropi
        </button>
      </div>
    </div>
  );
}