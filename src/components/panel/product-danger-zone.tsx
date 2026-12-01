"use client";

import { useActionState, useState } from "react";
import { lifecycleInitial } from "@/components/panel/product-editor-shared";
import { ProductDangerZoneCopy } from "@/components/panel/product-danger-zone-copy";
import { ProductDangerZoneTools } from "@/components/panel/product-danger-zone-tools";
import type { CatalogProduct } from "@/lib/catalog";
import { deactivateProductAction, deleteProductAction } from "@/server/catalog-actions";

export function ProductDangerZone({
  product,
  relatedOrderCount,
  canManageCommerce = false,
}: {
  product: CatalogProduct;
  relatedOrderCount: number;
  canManageCommerce?: boolean;
}) {
  const canDelete = relatedOrderCount === 0;
  const [deleteState, deleteAction, deletePending] = useActionState(deleteProductAction, lifecycleInitial);
  const [deactivateState, deactivateAction, deactivatePending] = useActionState(
    deactivateProductAction,
    lifecycleInitial,
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="peligro-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuidado</p>
      <h2 id="peligro-titulo" className="mt-0.5 text-sm font-semibold">
        Eliminar o desactivar
      </h2>
      <ProductDangerZoneCopy
        product={product}
        relatedOrderCount={relatedOrderCount}
        canDelete={canDelete}
        canManageCommerce={canManageCommerce}
        confirmDelete={confirmDelete}
      />
      {deleteState.error || deactivateState.error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {deleteState.error ?? deactivateState.error}
        </p>
      ) : null}
      {deactivateState.message ? (
        <p role="status" className="mt-2 text-sm font-semibold text-accent-strong">
          {deactivateState.message}
        </p>
      ) : null}
      <ProductDangerZoneTools
        product={product}
        canDelete={canDelete}
        canManageCommerce={canManageCommerce}
        confirmDelete={confirmDelete}
        setConfirmDelete={setConfirmDelete}
        deleteAction={deleteAction}
        deletePending={deletePending}
        deactivateAction={deactivateAction}
        deactivatePending={deactivatePending}
        available={product.available}
      />
    </section>
  );
}
