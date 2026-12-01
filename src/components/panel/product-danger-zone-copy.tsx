import type { ProductDangerZoneCopyProps } from "@/components/panel/product-danger-zone-copy-props";
import { ProductDangerZoneCopyStatus } from "@/components/panel/product-danger-zone-copy-status";

export function ProductDangerZoneCopy({
  product, relatedOrderCount, canDelete, canManageCommerce, confirmDelete,
}: ProductDangerZoneCopyProps) {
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

      <ProductDangerZoneCopyStatus
        product={product}
        canDelete={canDelete}
        canManageCommerce={canManageCommerce}
        confirmDelete={confirmDelete}
      />
    </>
  );
}