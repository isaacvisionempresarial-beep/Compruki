"use client";
import type { ComponentProps } from "react";
import { ConfirmationDeliveryAddress } from "@/components/store/confirmation-delivery-address";
import { ConfirmationDeliveryHead } from "@/components/store/confirmation-delivery-head";
import { ConfirmationDeliveryTools } from "@/components/store/confirmation-delivery-tools";
type Props = ComponentProps<typeof ConfirmationDeliveryTools> & { orderId: string; token: string; fields: ComponentProps<typeof ConfirmationDeliveryAddress> };
export function ConfirmationDeliveryBody({ orderId, token, fields, ...tools }: Props) { return (
    <>
      <ConfirmationDeliveryHead orderId={orderId} token={token} />
      <ConfirmationDeliveryAddress {...fields} />
      <ConfirmationDeliveryTools {...tools} />
    </>);
}
