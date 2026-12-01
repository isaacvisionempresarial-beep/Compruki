"use client";

import { useActionState, useState } from "react";
import { lifecycleInitial } from "@/components/panel/product-editor-shared";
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
      {canDelete && canManageCommerce ? (
        <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
          No hay pedidos con este SKU. Puedes eliminarlo del catálogo. Esto no se puede deshacer. No cobra ni confirma un
          pedido.
        </p>
      ) : canDelete ? (
        <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
          No hay pedidos con este SKU. Solo el propietario puede eliminarlo. Puedes marcarlo como no disponible. No cobra
          ni confirma un pedido.
        </p>
      ) : (
        <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
          Hay {relatedOrderCount === 1 ? "1 pedido" : `${relatedOrderCount} pedidos`} con este producto. No se puede
          eliminar; solo puedes marcarlo como no disponible para que no se pida. No cobra ni confirma un pedido.
        </p>
      )}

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

      {canDelete && canManageCommerce && confirmDelete ? (
        <p className="mt-2 text-sm font-semibold text-danger">¿Eliminar {product.title}?</p>
      ) : null}
      {!canDelete || !canManageCommerce ? (
        product.available ? (
          <p className="mt-2 max-w-2xl text-xs leading-5 text-muted">
            Marcarlo como no disponible no cambia el precio ni la publicación. No cobra.
            {product.published ? " Sigue publicado, pero no se puede pedir." : " Sigue sin publicar."}
          </p>
        ) : (
          <p className="mt-2 text-sm font-semibold text-muted">
            Ya está marcado como no disponible. No cambia el precio ni la publicación. No cobra.
          </p>
        )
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