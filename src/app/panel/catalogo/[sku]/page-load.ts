import { getCatalogProduct } from "@/server/catalog-store";
import { skuCostPreviewNote } from "@/lib/store-order";
import { countOrdersForSku, listOrders, storedLinesForSku } from "@/server/order-store";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { listOpenProductQuestionsForSku } from "@/server/product-questions";

/** Carga el producto y sus datos de edición; `null` si el SKU no existe. */
export async function loadCatalogProductPage(sku: string) {
  const [product, access] = await Promise.all([getCatalogProduct(sku), requirePanelAccess()]);
  if (!product) return null;
  const [relatedOrderCount, storedLines, orders, openQuestions] = await Promise.all([
    countOrdersForSku(product.sku), storedLinesForSku(product.sku), listOrders(), listOpenProductQuestionsForSku(product.sku),
  ]);
  const guide = { sku: product.sku, cost: product.cost, shipping: product.shipping, commissions: product.commissions };
  const costPreview = skuCostPreviewNote(orders.filter((order) => order.lines.some((line) => line.sku === product.sku)), product.sku, guide);
  return { product, relatedOrderCount, storedLines, costPreview, openQuestions, canManageCommerce: hasPermission(access, "catalog_manage") };
}
