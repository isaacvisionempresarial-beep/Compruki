import Link from "next/link";

export function CatalogScreenHeaderActions({ canManageCommerce }: { canManageCommerce: boolean }) {
  return (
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
  );
}
