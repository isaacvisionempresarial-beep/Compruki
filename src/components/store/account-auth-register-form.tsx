"use client";

import { useActionState } from "react";
import { customerSignUpAction } from "@/server/customer-auth-actions";
import { AccountField, fieldClass, initial } from "@/components/store/account-screen-shared";
import { GoogleSignInButton } from "@/components/store/account-auth-google-button";

export function AccountAuthRegister({ nextPath, onLogin }: { nextPath: string; onLogin: () => void }) {
  const [state, action, pending] = useActionState(customerSignUpAction, initial);
  return (
    <div className="mt-4 grid gap-3">
      <GoogleSignInButton nextPath={nextPath} />
      <form action={action} className="grid gap-3">
        <input type="hidden" name="next" value={nextPath} />
        <AccountField label="Nombre" htmlFor="reg-name">
          <input id="reg-name" name="name" autoComplete="name" className={fieldClass} />
        </AccountField>
        <AccountField label="Correo" htmlFor="reg-email">
          <input id="reg-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </AccountField>
        <AccountField label="Contraseña" htmlFor="reg-password" hint="Mínimo 8 caracteres.">
          <input id="reg-password" name="password" type="password" required autoComplete="new-password" minLength={8} className={fieldClass} />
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
          Crear cuenta
        </button>
      </form>
      <button type="button" className="text-sm font-semibold text-accent-strong underline-offset-2 hover:underline" onClick={onLogin}>
        Ya tengo cuenta
      </button>
    </div>
  );
}