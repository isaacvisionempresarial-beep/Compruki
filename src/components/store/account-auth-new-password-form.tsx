"use client";

import { useActionState } from "react";
import { customerUpdatePasswordAction } from "@/server/customer-auth-actions";
import { AccountField, fieldClass, initial } from "@/components/store/account-screen-shared";

export function AccountAuthNewPassword() {
  const [state, action, pending] = useActionState(customerUpdatePasswordAction, initial);
  return (
    <form action={action} className="mt-4 grid gap-3">
      <AccountField label="Nueva contraseña" htmlFor="new-password">
        <input id="new-password" name="password" type="password" required minLength={8} autoComplete="new-password" className={fieldClass} />
      </AccountField>
      <AccountField label="Confirmar" htmlFor="new-confirm">
        <input id="new-confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" className={fieldClass} />
      </AccountField>
      {state.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait"
      >
        Guardar clave
      </button>
    </form>
  );
}
