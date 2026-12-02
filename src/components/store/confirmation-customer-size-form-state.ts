"use client";
import { useActionState, useState } from "react";
import { type CustomerOrder } from "@/lib/store-order";
import { chooseCustomerSizeAction } from "@/server/customer-lookup";
import { sizeInitial, type CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { customerSizeFormDerived } from "@/components/store/confirmation-customer-size-form-derived";

export type CustomerSizeFormState = ReturnType<typeof useCustomerSizeForm>;

export function useCustomerSizeForm(order: CustomerOrder, choices: Array<CustomerSizeChoice | null>) {
  const [state, action, pending] = useActionState(chooseCustomerSizeAction, sizeInitial), [picked, setPicked] = useState(order.lines.map((line) => line.variant ?? ""));
  const onPick = (index: number, value: string) => setPicked((current) => current.map((item, position) => (position === index ? value : item)));
  return { action, error: state.error, pending, picked, onPick, ...customerSizeFormDerived(order, choices, picked) };
}
