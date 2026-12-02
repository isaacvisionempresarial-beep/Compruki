"use client";
import { useActionState } from "react";
import { customerRecoverAction } from "@/server/customer-auth-actions";
import { initial } from "@/components/store/account-screen-shared";
import { AccountAuthRecoverBody } from "@/components/store/account-auth-recover-body";
export function AccountAuthRecover({ onBack }: { onBack: () => void }) {
  const [state, action, pending] = useActionState(customerRecoverAction, initial);
  return (
    <form action={action} className="mt-4 grid gap-3">
      <AccountAuthRecoverBody error={state.error} message={state.message} pending={pending} onBack={onBack} />
    </form>
  );
}
