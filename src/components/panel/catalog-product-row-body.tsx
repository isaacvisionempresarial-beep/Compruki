import { CatalogProductRowDrift } from "@/components/panel/catalog-product-row-drift";
import { CatalogProductRowEconomics } from "@/components/panel/catalog-product-row-economics";
import { CatalogProductRowIdentity } from "@/components/panel/catalog-product-row-identity";
import type { catalogProductRowMeta } from "@/components/panel/catalog-product-row-derived";
import type { CatalogProductRowProps } from "@/components/panel/catalog-product-row-props";

export function CatalogProductRowBody({ product, meta, hold, drift, openQuestionCount, hasOrders, canManageCommerce }: Omit<CatalogProductRowProps, never> & { meta: ReturnType<typeof catalogProductRowMeta> }) {
  return (
    <div className="min-w-0 flex-1">
      <CatalogProductRowIdentity product={product} meta={meta} hold={hold} openQuestionCount={openQuestionCount} hasOrders={hasOrders} canManageCommerce={canManageCommerce} />
      <CatalogProductRowEconomics product={product} />
      {drift ? <CatalogProductRowDrift drift={drift} /> : null}
    </div>
  );
}
