"use client";

import { useActionState } from "react";
import { customerSignInAction } from "@/server/customer-auth-actions";
import { AccountField, fieldClass, initial } from "@/components/store/account-screen-shared";
import { GoogleSignInButton } from "@/components/store/account-auth-google-button";

export function AccountAuthLogin({
  nextPath,
  onRegister,
  onRecover,
}: {
  nextPath: string;
  onRegister: () => void;
  onRecover: () => void;
}) {
  const [state, action, pending] = useActionState(customerSignInAction, initial);
  return (
    <div className="mt-4 grid gap-3">
      <GoogleSignInButton nextPath={nextPath} />
      <p className="text-center text-[10px] font-bold tracking-[0.08em] text-muted uppercase">o con correo</p>
      <form action={action} className="grid gap-3">
        <input type="hidden" name="next" value={nextPath} />
        <AccountField label="Correo" htmlFor="login-email">
          <input id="login-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </AccountField>
        <AccountField label="Contraseña" htmlFor="login-password">
          <input id="login-password" name="password" type="password" required autoComplete="current-password" className={fieldClass} />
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
          Entrar
        </button>
      </form>
      <nav className="flex flex-wrap gap-3 text-sm font-semibold">
        <button type="button" className="text-accent-strong underline-offset-2 hover:underline" onClick={onRegister}>
          Crear cuenta
        </button>
        <button type="button" className="text-muted underline-offset-2 hover:underline" onClick={onRecover}>
          Olvidé la clave
        </button>
      </nav>
    </div>
  );
}