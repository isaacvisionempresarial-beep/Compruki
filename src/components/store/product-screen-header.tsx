import type { PublicProduct } from "@/server/catalog-store";
import { ProductScreenHeaderBack } from "@/components/store/product-screen-header-back";
import { ProductScreenHeaderBreadcrumb } from "@/components/store/product-screen-header-breadcrumb";
export function ProductScreenHeader({ product }: { product: PublicProduct }) {
  return (
    <div className="store-rise" style={{ animationDelay: "40ms" }}>
      <ProductScreenHeaderBreadcrumb product={product} />
      <ProductScreenHeaderBack />
    </div>
  );
}
