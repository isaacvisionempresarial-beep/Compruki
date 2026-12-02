"use client";
import { useActionState } from "react";
import { customerSignUpAction } from "@/server/customer-auth-actions";
import { initial } from "@/components/store/account-screen-shared";
import { AccountAuthRegisterFields } from "@/components/store/account-auth-register-fields";
export function AccountAuthRegisterFormBox({ nextPath }: { nextPath: string }) {
  const [state, action, pending] = useActionState(customerSignUpAction, initial);
  return (
    <form action={action} className="grid gap-3">
      <AccountAuthRegisterFields nextPath={nextPath} state={state} />
      <button type="submit" disabled={pending} className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait">Crear cuenta</button>
    </form>
  );
}
