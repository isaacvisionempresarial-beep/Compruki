"use client";

import { ConfirmationCare } from "@/components/store/confirmation-care";
import { CustomerDelivery } from "@/components/store/confirmation-delivery";
import { OrderProgress } from "@/components/store/confirmation-progress";
import { CustomerProducts, ProductList } from "@/components/store/confirmation-products";
import { ConfirmationReadonlyDelivery } from "@/components/store/confirmation-readonly-delivery";
import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import type { CustomerOrder } from "@/lib/store-order";

export function ConfirmationScreenDetails({
  order,
  images,
  sizes,
  token,
  editable,
}: {
  order: CustomerOrder;
  images: CustomerImages[];
  sizes: CustomerSizeChoice[];
  token: string;
  editable: string | false;
}) {
  return (
    <div className="store-rise space-y-2.5" style={{ animationDelay: "140ms" }}>
      <OrderProgress order={order} sizes={sizes} />

      <div className="grid gap-2.5 lg:grid-cols-2">
        {editable ? (
          <CustomerDelivery order={order} token={token} />
        ) : (
          <ConfirmationReadonlyDelivery order={order} />
        )}

        {editable ? (
          <CustomerProducts order={order} token={token} images={images} sizes={sizes} />
        ) : (
          <ProductList order={order} images={images} />
        )}
      </div>

      <ConfirmationCare order={order} token={token} />
    </div>
  );
}
