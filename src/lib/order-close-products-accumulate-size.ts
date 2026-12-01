import type { SizeGuide } from "@/lib/order-size";
import type { CloseOrder, ProductResult } from "@/lib/order-close-types";
import { sizeBucketLabel } from "@/lib/order-close-products-helpers";

export function addSizeBucket(current: ProductResult, line: CloseOrder["lines"][number], guides: SizeGuide[], confirmed: boolean, returned: boolean) {
  const label = sizeBucketLabel(line, guides.find((item) => item.sku === line.sku));
  if (label && (confirmed || returned)) {
    const bucket = current.sizes.find((item) => item.label === label) ?? { label, confirmedUnits: 0, returnedUnits: 0 };
    if (!current.sizes.includes(bucket)) current.sizes.push(bucket);
    if (confirmed) bucket.confirmedUnits += line.quantity;
    if (returned) bucket.returnedUnits += line.quantity;
  }
}
