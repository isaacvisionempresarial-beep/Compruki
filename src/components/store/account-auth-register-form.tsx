"use client";
import { useActionState } from "react";
import { customerSignUpAction } from "@/server/customer-auth-actions";
import { initial } from "@/components/store/account-screen-shared";
import { AccountAuthRegisterFields } from "@/components/store/account-auth-register-fields";
import { GoogleSignInButton } from "@/components/store/account-auth-google-button";
export function AccountAuthRegister({ nextPath, onLogin }: { nextPath: string; onLogin: () => void }) {
  const [state, action, pending] = useActionState(customerSignUpAction, initial);
  return (
    <div className="mt-4 grid gap-3">
      <GoogleSignInButton nextPath={nextPath} />
      <form action={action} className="grid gap-3">
        <AccountAuthRegisterFields nextPath={nextPath} state={state} />
        <button type="submit" disabled={pending} className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait">Crear cuenta</button>
      </form>
      <button type="button" className="text-sm font-semibold text-accent-strong underline-offset-2 hover:underline" onClick={onLogin}>Ya tengo cuenta</button>
    </div>
  );
}
