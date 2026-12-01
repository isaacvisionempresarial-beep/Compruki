import { type CustomerOrder } from "@/lib/store-order";
import { type CustomerImages, type CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { CustomerSizeForm } from "@/components/store/confirmation-customer-size-form";
import { ProductList } from "@/components/store/confirmation-product-list";

export { ProductList } from "@/components/store/confirmation-product-list";
export { CustomerSizeForm } from "@/components/store/confirmation-customer-size-form";

export function CustomerProducts({
  order,
  token,
  images,
  sizes,
}: {
  order: CustomerOrder;
  token: string;
  images: CustomerImages[];
  sizes: CustomerSizeChoice[];
}) {
  const choices = order.lines.map(
    (line) => sizes.find((item) => item.sku === line.sku && item.sizeKind && item.variants.length > 0) ?? null,
  );
  if (!choices.some(Boolean)) return <ProductList order={order} images={images} />;

  return <CustomerSizeForm order={order} token={token} images={images} choices={choices} />;
}