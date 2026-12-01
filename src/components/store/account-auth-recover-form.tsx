"use client";

import { useActionState } from "react";
import { customerRecoverAction } from "@/server/customer-auth-actions";
import { AccountField, fieldClass, initial } from "@/components/store/account-screen-shared";

export function AccountAuthRecover({ onBack }: { onBack: () => void }) {
  const [state, action, pending] = useActionState(customerRecoverAction, initial);
  return (
    <form action={action} className="mt-4 grid gap-3">
      <AccountField label="Correo" htmlFor="rec-email">
        <input id="rec-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
      </AccountField>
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
        Enviar enlace
      </button>
      <button type="button" className="text-sm font-semibold text-muted underline-offset-2 hover:underline" onClick={onBack}>
        Volver
      </button>
    </form>
  );
}
