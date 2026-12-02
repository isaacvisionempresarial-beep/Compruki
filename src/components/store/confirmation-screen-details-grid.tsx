"use client";

import { CustomerDelivery } from "@/components/store/confirmation-delivery";
import { CustomerProducts, ProductList } from "@/components/store/confirmation-products";
import { ConfirmationReadonlyDelivery } from "@/components/store/confirmation-readonly-delivery";
import type { ConfirmationScreenDetailsProps } from "@/components/store/confirmation-screen-details-types";

export function ConfirmationScreenDetailsGrid({ order, images, sizes, token, editable }: ConfirmationScreenDetailsProps) {
  return (
    <div className="grid gap-2.5 lg:grid-cols-2">
      {editable ? <CustomerDelivery order={order} token={token} /> : <ConfirmationReadonlyDelivery order={order} />}

      {editable ? <CustomerProducts order={order} token={token} images={images} sizes={sizes} /> : <ProductList order={order} images={images} />}
    </div>
  );
}
