"use client";

import { AccountField, fieldClass } from "@/components/store/account-screen-shared";

export function AccountAuthLoginFormFields({
  nextPath,
  error,
  pending,
}: {
  nextPath: string;
  error: string | null;
  pending: boolean;
}) {
  return (
    <>
      <input type="hidden" name="next" value={nextPath} />
      <AccountField label="Correo" htmlFor="login-email">
        <input id="login-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
      </AccountField>
      <AccountField label="Contraseña" htmlFor="login-password">
        <input id="login-password" name="password" type="password" required autoComplete="current-password" className={fieldClass} />
      </AccountField>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait"
      >
        Entrar
      </button>
    </>
  );
}
