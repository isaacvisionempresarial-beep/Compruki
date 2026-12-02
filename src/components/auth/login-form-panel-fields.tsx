"use client";

import { initialState } from "@/components/auth/login-screen-shared";
import { LoginFormPanelFieldsBody } from "@/components/auth/login-form-panel-fields-body";
import { signIn } from "@/server/auth";
import { useActionState } from "react";

export function LoginFormPanelFields({ onRecover }: { onRecover: () => void }) {
  const [state, formAction, pending] = useActionState(signIn, initialState);

  return (
    <form action={formAction} className="mt-5 space-y-3.5">
      <LoginFormPanelFieldsBody error={state.error} pending={pending} onRecover={onRecover} />
    </form>
  );
}
