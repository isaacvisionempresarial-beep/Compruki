"use client";
import { type CustomerOrder } from "@/lib/store-order";
import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { CustomerSizeFormBody } from "@/components/store/confirmation-customer-size-form-body";
import { useCustomerSizeForm } from "@/components/store/confirmation-customer-size-form-state";
export function CustomerSizeForm({ order, token, images, choices }: { order: CustomerOrder; token: string; images: CustomerImages[]; choices: Array<CustomerSizeChoice | null> }) {
  const form = useCustomerSizeForm(order, choices);
  return (
    <form action={form.action} className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
      <CustomerSizeFormBody order={order} token={token} images={images} choices={choices} form={form} />
    </form>
  );
}
