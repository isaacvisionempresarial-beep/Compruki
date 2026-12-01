"use client";

import { useActionState, useEffect, useState } from "react";
import { customerSaveProfileAction } from "@/server/customer-auth-actions";
import { initial } from "@/components/store/account-screen-shared";
import { AccountProfileLinks } from "@/components/store/account-profile-links";
import { AccountProfileSectionFields } from "@/components/store/account-profile-section-fields";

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
        <AccountProfileSectionFields
          nameValue={nameValue}
          setNameValue={setNameValue}
          phoneValue={phoneValue}
          setPhoneValue={setPhoneValue}
          notifyMail={notifyMail}
          setNotifyMail={setNotifyMail}
          pending={pending}
          error={state.error}
          message={state.message}
        />
      </form>
      <AccountProfileLinks />
    </section>
  );
}
