"use client";

import { AccountField, fieldClass } from "@/components/store/account-screen-shared";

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
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      {message ? (
        <p role="status" className="text-sm text-accent-strong">
          {message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait"
      >
        Guardar
      </button>
    </>
  );
}
