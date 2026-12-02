import { OrderEditorProductsLines } from "@/components/panel/order-editor-products-lines";
import { OrderEditorProductsSummary } from "@/components/panel/order-editor-products-summary";
import type { CostGuide, PriceGuide, StoreOrder } from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";

export function OrderEditorProducts({ order, products, priceGuides, costGuides, canManageOrderMoney }: {
  order: StoreOrder; products: OrderableProduct[]; priceGuides: PriceGuide[]; costGuides: CostGuide[]; canManageOrderMoney: boolean;
}) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-productos"><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Líneas</p><h2 id="pedido-productos" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Productos</h2>
      <OrderEditorProductsLines order={order} products={products} canManageOrderMoney={canManageOrderMoney} />
      <OrderEditorProductsSummary order={order} priceGuides={priceGuides} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} />
    </section>
  );
}
