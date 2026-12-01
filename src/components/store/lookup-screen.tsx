"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { normalizeOrderNumber, normalizePhone } from "@/lib/store-order";
import { lookupOrderAction, type LookupOrderState } from "@/server/customer-lookup";
import { LookupScreenHero } from "@/components/store/lookup-screen-hero";
import { LookupScreenForm } from "@/components/store/lookup-screen-form";

const initialState: LookupOrderState = { error: null };

export function LookupScreen() {
  const [state, formAction, pending] = useActionState(lookupOrderAction, initialState);
  const [number, setNumber] = useState("");
  const [phone, setPhone] = useState("");
  const orderNumber = normalizeOrderNumber(number);
  const phoneNumber = normalizePhone(phone);
  const canSearch = /^P-\d{4,6}$/.test(orderNumber) && /^3\d{9}$/.test(phoneNumber);

  return (
    <div className="mx-auto max-w-xl space-y-3">
      <LookupScreenHero />
      <LookupScreenForm
        formAction={formAction}
        pending={pending}
        number={number}
        setNumber={setNumber}
        phone={phone}
        setPhone={setPhone}
        orderNumber={orderNumber}
        phoneNumber={phoneNumber}
        canSearch={canSearch}
        state={state}
      />
      <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
        <Link
          href="/tienda"
          className="inline-flex h-9 items-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark"
        >
          Volver a la tienda
        </Link>
        <Link
          href="/tienda/condiciones"
          title="Leerlas no registra pedido ni cobra."
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Condiciones
        </Link>
        <Link
          href="/tienda/privacidad"
          title="Leerla no registra pedido ni cobra."
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Privacidad
        </Link>
      </nav>
    </div>
  );
}