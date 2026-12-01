import { CatalogScreen } from "@/components/panel/catalog-screen";
import { listProducts } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { listOpenProductQuestionCountBySku } from "@/server/product-questions";
import { parseCatalogFilter } from "@/app/panel/catalogo/page-filter";

export async function renderCatalogPage(filtro?: string) {
  const initialFilter = parseCatalogFilter(filtro);
  const [products, orders, access, openQuestionCounts] = await Promise.all([
    listProducts(), listOrders(), requirePanelAccess(), listOpenProductQuestionCountBySku(),
  ]);
  return (
    <CatalogScreen
      products={products} orders={orders} canManageCommerce={hasPermission(access, "catalog_manage")}
      openQuestionCounts={openQuestionCounts} initialFilter={initialFilter}
    />
  );
}
