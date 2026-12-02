"use client";

import { ConfirmationCare } from "@/components/store/confirmation-care";
import { ConfirmationScreenDetailsGrid } from "@/components/store/confirmation-screen-details-grid";
import { OrderProgress } from "@/components/store/confirmation-progress";
import type { ConfirmationScreenDetailsProps } from "@/components/store/confirmation-screen-details-types";

export function ConfirmationScreenDetails({ order, images, sizes, token, editable }: ConfirmationScreenDetailsProps) {
  return (
    <div className="store-rise space-y-2.5" style={{ animationDelay: "140ms" }}>
      <OrderProgress order={order} sizes={sizes} />

      <ConfirmationScreenDetailsGrid order={order} images={images} sizes={sizes} token={token} editable={editable} />

      <ConfirmationCare order={order} token={token} />
    </div>
  );
}
