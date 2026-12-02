"use client";

import { useActionState } from "react";
import { customerSignInAction } from "@/server/customer-auth-actions";
import { initial } from "@/components/store/account-screen-shared";
import { AccountAuthLoginView } from "@/components/store/account-auth-login-form-view";

export function AccountAuthLogin({ nextPath, onRegister, onRecover }: { nextPath: string; onRegister: () => void; onRecover: () => void }) {
  const [state, action, pending] = useActionState(customerSignInAction, initial);
  return <AccountAuthLoginView nextPath={nextPath} action={action} error={state.error} pending={pending} onRegister={onRegister} onRecover={onRecover} />;
}
