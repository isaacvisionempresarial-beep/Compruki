import { ProductDangerZoneCopy } from "@/components/panel/product-danger-zone-copy";
import { ProductDangerZoneStatus } from "@/components/panel/product-danger-zone-status";
import { ProductDangerZoneTools } from "@/components/panel/product-danger-zone-tools";
import { useProductDangerZoneState } from "@/components/panel/use-product-danger-zone-state";
import type { ProductDangerZoneProps } from "@/components/panel/product-danger-zone-props";

export function ProductDangerZoneBody({ product, relatedOrderCount, canManageCommerce = false }: ProductDangerZoneProps) {
  const d = useProductDangerZoneState(relatedOrderCount);
  return (
    <>
      <ProductDangerZoneCopy product={product} relatedOrderCount={relatedOrderCount} canDelete={d.canDelete} canManageCommerce={canManageCommerce} confirmDelete={d.confirmDelete} /><ProductDangerZoneStatus deleteError={d.deleteState.error} deactivateError={d.deactivateState.error} deactivateMessage={d.deactivateState.message} />
      <ProductDangerZoneTools product={product} canDelete={d.canDelete} canManageCommerce={canManageCommerce} confirmDelete={d.confirmDelete} setConfirmDelete={d.setConfirmDelete} deleteAction={d.deleteAction} deletePending={d.deletePending} deactivateAction={d.deactivateAction} deactivatePending={d.deactivatePending} available={product.available} />
    </>
  );
}
