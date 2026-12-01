import type { CatalogProduct } from "@/lib/catalog";

export function ProductDangerZoneCopy({
  product,
  relatedOrderCount,
  canDelete,
  canManageCommerce,
  confirmDelete,
}: {
  product: CatalogProduct;
  relatedOrderCount: number;
  canDelete: boolean;
  canManageCommerce: boolean;
  confirmDelete: boolean;
}) {
  return (
    <>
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
    </>
  );
}
