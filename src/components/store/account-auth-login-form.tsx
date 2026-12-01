"use client";

import { useActionState } from "react";
import { customerSignInAction } from "@/server/customer-auth-actions";
import { initial } from "@/components/store/account-screen-shared";
import { GoogleSignInButton } from "@/components/store/account-auth-google-button";
import { AccountAuthLoginFormFields } from "@/components/store/account-auth-login-form-fields";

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
        <AccountAuthLoginFormFields nextPath={nextPath} error={state.error} pending={pending} />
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
