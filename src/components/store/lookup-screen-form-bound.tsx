"use client";
import { LookupScreenForm } from "@/components/store/lookup-screen-form";
import { useLookupScreenState } from "@/components/store/lookup-screen-state";
export function LookupScreenFormBound() {
  const form = useLookupScreenState();
  return (
    <LookupScreenForm
      formAction={form.formAction} pending={form.pending} number={form.number} setNumber={form.setNumber} phone={form.phone} setPhone={form.setPhone}
      orderNumber={form.orderNumber} phoneNumber={form.phoneNumber} canSearch={form.canSearch} state={form.state}
    />
  );
}
