"use client";
import { LookupScreenHero } from "@/components/store/lookup-screen-hero";
import { LookupScreenForm } from "@/components/store/lookup-screen-form";
import { LookupScreenNav } from "@/components/store/lookup-screen-nav";
import { useLookupScreenState } from "@/components/store/lookup-screen-state";
export function LookupScreen() {
  const form = useLookupScreenState();
  return (
    <div className="mx-auto max-w-xl space-y-3">
      <LookupScreenHero />
      <LookupScreenForm
        formAction={form.formAction} pending={form.pending} number={form.number} setNumber={form.setNumber} phone={form.phone} setPhone={form.setPhone}
        orderNumber={form.orderNumber} phoneNumber={form.phoneNumber} canSearch={form.canSearch} state={form.state}
      />
      <LookupScreenNav />
    </div>
  );
}
