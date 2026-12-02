"use client";

import type { LookupScreenFormProps } from "@/components/store/lookup-screen-form-types";
import { LookupScreenFormFields } from "@/components/store/lookup-screen-form-fields";
import { LookupScreenFormSubmit } from "@/components/store/lookup-screen-form-submit";

export function LookupScreenForm({ formAction, pending, number, setNumber, phone, setPhone, orderNumber, phoneNumber, canSearch, state }: LookupScreenFormProps) {
  return (
    <form action={formAction} className="store-rise elevate-1 space-y-2.5 rounded-[14px] border border-line bg-card px-3.5 py-3.5" style={{ animationDelay: "110ms" }} aria-labelledby="consulta-pedido">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</p>
      <h2 id="consulta-pedido" className="mt-0.5 text-sm font-semibold">Número y celular</h2>
      <LookupScreenFormFields number={number} setNumber={setNumber} phone={phone} setPhone={setPhone} />
      <LookupScreenFormSubmit pending={pending} canSearch={canSearch} orderNumber={orderNumber} phoneNumber={phoneNumber} state={state} />
    </form>
  );
}
