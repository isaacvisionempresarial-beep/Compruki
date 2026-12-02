"use client";
import { useConfirmationDeliveryAddressLists } from "@/components/store/confirmation-delivery-address-lists";
import { ConfirmationDeliveryAddressContact } from "@/components/store/confirmation-delivery-address-contact";
import { ConfirmationDeliveryAddressPlace } from "@/components/store/confirmation-delivery-address-place";
import type { ConfirmationDeliveryAddressProps } from "@/components/store/confirmation-delivery-address-props";
export function ConfirmationDeliveryAddress(props: ConfirmationDeliveryAddressProps) {
  const { departments, cities } = useConfirmationDeliveryAddressLists(props.department, props.city);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <ConfirmationDeliveryAddressContact {...props} />
      <ConfirmationDeliveryAddressPlace {...props} departments={departments} cities={cities} />
    </div>
  );
}
