"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { customerSaveProfileAction, customerSignOutAction } from "@/server/customer-auth-actions";
import { AccountField, fieldClass, initial } from "@/components/store/account-screen-shared";

export function AccountProfileSection({
  displayName,
  email,
  phone,
  emailOrderUpdates,
}: {
  displayName: string;
  email: string;
  phone: string;
  emailOrderUpdates: boolean;
}) {
  const [state, action, pending] = useActionState(customerSaveProfileAction, initial);
  const [nameValue, setNameValue] = useState(displayName);
  const [phoneValue, setPhoneValue] = useState(phone);
  const [notifyMail, setNotifyMail] = useState(emailOrderUpdates);

  useEffect(() => {
    setNameValue(displayName);
    setPhoneValue(phone);
    setNotifyMail(emailOrderUpdates);
  }, [displayName, phone, emailOrderUpdates]);

  return (
    <section className="elevate-1 rounded-[18px] border border-line bg-card px-3.5 py-3.5 sm:px-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Perfil</p>
          <h2 className="mt-0.5 text-base font-bold">Datos de contacto</h2>
          <p className="mt-1 truncate text-sm text-muted">{email}</p>
        </div>
        <span className="shrink-0 rounded-[8px] bg-accent/15 px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] text-accent-strong uppercase">
          Sesión
        </span>
      </div>
      <form action={action} className="mt-3 grid gap-2.5">
        <AccountField label="Nombre" htmlFor="prof-name">
          <input
            id="prof-name"
            name="name"
            value={nameValue}
            onChange={(event) => setNameValue(event.target.value)}
            className={fieldClass}
          />
        </AccountField>
        <AccountField label="Celular" htmlFor="prof-phone" hint="10 dígitos, opcional.">
          <input
            id="prof-phone"
            name="phone"
            inputMode="tel"
            value={phoneValue}
            onChange={(event) => setPhoneValue(event.target.value)}
            className={fieldClass}
          />
        </AccountField>
        <label className="flex items-start gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2.5 text-sm">
          <input
            type="checkbox"
            name="emailOrderUpdates"
            checked={notifyMail}
            onChange={(event) => setNotifyMail(event.target.checked)}
            className="mt-0.5"
          />
          <span>Avisarme por correo cuando cambie el estado del pedido.</span>
        </label>
        {state.error ? (
          <p role="alert" className="text-sm font-semibold text-danger">
            {state.error}
          </p>
        ) : null}
        {state.message ? (
          <p role="status" className="text-sm text-accent-strong">
            {state.message}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait"
        >
          Guardar
        </button>
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-3 text-sm">
        <form action={customerSignOutAction}>
          <button type="submit" className="font-semibold text-muted underline-offset-2 hover:underline">
            Cerrar sesión
          </button>
        </form>
        <Link href="/tienda/carrito" className="font-semibold text-accent-strong underline-offset-2 hover:underline">
          Carrito
        </Link>
        <Link href="/tienda/pagar" className="font-semibold underline-offset-2 hover:underline">
          Ir a pagar
        </Link>
        <Link href="/tienda/privacidad" className="font-semibold underline-offset-2 hover:underline">
          Privacidad
        </Link>
      </div>
    </section>
  );
}