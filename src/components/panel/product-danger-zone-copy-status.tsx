import type { ProductDangerZoneCopyProps } from "@/components/panel/product-danger-zone-copy-props";

export function ProductDangerZoneCopyStatus({
  product,
  canDelete,
  canManageCommerce,
  confirmDelete,
}: Omit<ProductDangerZoneCopyProps, "relatedOrderCount">) {
  return (
    <>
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
