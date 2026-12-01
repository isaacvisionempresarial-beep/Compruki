import { CatalogScreenHeaderActions } from "@/components/panel/catalog-screen-header-actions";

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
      <CatalogScreenHeaderActions canManageCommerce={canManageCommerce} />
    </div>
  );
}
