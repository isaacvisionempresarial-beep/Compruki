"use client";

import { AccountField, fieldClass } from "@/components/store/account-screen-shared";
import { AccountProfileSectionFeedback } from "@/components/store/account-profile-section-feedback";

export function AccountProfileSectionFields({
  nameValue,
  setNameValue,
  phoneValue,
  setPhoneValue,
  notifyMail,
  setNotifyMail,
  pending,
  error,
  message,
}: {
  nameValue: string;
  setNameValue: (value: string) => void;
  phoneValue: string;
  setPhoneValue: (value: string) => void;
  notifyMail: boolean;
  setNotifyMail: (value: boolean) => void;
  pending: boolean;
  error: string | null;
  message: string | null;
}) {
  return (
    <>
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
      <AccountProfileSectionFeedback pending={pending} error={error} message={message} />
    </>
  );
}
