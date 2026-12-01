"use client";

import type { CatalogProduct } from "@/lib/catalog";
import { ProductDangerZoneToolsActions } from "@/components/panel/product-danger-zone-tools-actions";

export function ProductDangerZoneTools({
  product,
  canDelete,
  canManageCommerce,
  confirmDelete,
  setConfirmDelete,
  deleteAction,
  deletePending,
  deactivateAction,
  deactivatePending,
  available,
}: {
  product: CatalogProduct;
  canDelete: boolean;
  canManageCommerce: boolean;
  confirmDelete: boolean;
  setConfirmDelete: (value: boolean) => void;
  deleteAction: (payload: FormData) => void;
  deletePending: boolean;
  deactivateAction: (payload: FormData) => void;
  deactivatePending: boolean;
  available: boolean;
}) {
  return (
    <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <ProductDangerZoneToolsActions
        product={product}
        canDelete={canDelete}
        canManageCommerce={canManageCommerce}
        confirmDelete={confirmDelete}
        setConfirmDelete={setConfirmDelete}
        deleteAction={deleteAction}
        deletePending={deletePending}
        deactivateAction={deactivateAction}
        deactivatePending={deactivatePending}
        available={available}
      />
    </nav>
  );
}
