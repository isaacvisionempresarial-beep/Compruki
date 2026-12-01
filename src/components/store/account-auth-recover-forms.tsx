"use client";

import { useActionState } from "react";
import { customerRecoverAction, customerUpdatePasswordAction } from "@/server/customer-auth-actions";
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