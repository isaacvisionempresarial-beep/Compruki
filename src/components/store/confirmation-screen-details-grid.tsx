"use client";

import { CustomerDelivery } from "@/components/store/confirmation-delivery";
import { CustomerProducts, ProductList } from "@/components/store/confirmation-products";
import { ConfirmationReadonlyDelivery } from "@/components/store/confirmation-readonly-delivery";
import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import type { CustomerOrder } from "@/lib/store-order";

export function ConfirmationScreenDetailsGrid({ order, images, sizes, token, editable }: {
  order: CustomerOrder; images: CustomerImages[]; sizes: CustomerSizeChoice[]; token: string; editable: string | false;
}) {
  return (
    <div className="grid gap-2.5 lg:grid-cols-2">
      {editable ? <CustomerDelivery order={order} token={token} /> : <ConfirmationReadonlyDelivery order={order} />}

      {editable ? <CustomerProducts order={order} token={token} images={images} sizes={sizes} /> : <ProductList order={order} images={images} />}
    </div>
  );
}
