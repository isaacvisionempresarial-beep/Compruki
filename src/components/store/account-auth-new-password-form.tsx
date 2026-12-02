"use client";
import { useActionState } from "react";
import { customerUpdatePasswordAction } from "@/server/customer-auth-actions";
import { initial } from "@/components/store/account-screen-shared";
import { AccountAuthNewPasswordBody } from "@/components/store/account-auth-new-password-body";

export function AccountAuthNewPassword() {
  const [state, action, pending] = useActionState(customerUpdatePasswordAction, initial);
  return (
    <form action={action} className="mt-4 grid gap-3">
      <AccountAuthNewPasswordBody error={state.error} pending={pending} />
    </form>
  );
}
