"use client";

import { initialState } from "@/components/auth/login-screen-shared";
import { LoginFormPanelFieldsEmail } from "@/components/auth/login-form-panel-fields-email";
import { LoginFormPanelFieldsFooter } from "@/components/auth/login-form-panel-fields-footer";
import { LoginFormPanelFieldsPassword } from "@/components/auth/login-form-panel-fields-password";
import { LoginFormPanelFieldsSubmit } from "@/components/auth/login-form-panel-fields-submit";
import { signIn } from "@/server/auth";
import { useActionState, useState } from "react";

export function LoginFormPanelFields({ onRecover }: { onRecover: () => void }) {
  const [state, formAction, pending] = useActionState(signIn, initialState), [visible, setVisible] = useState(false);

  return (
    <form action={formAction} className="mt-5 space-y-3.5">
      <LoginFormPanelFieldsEmail hasError={Boolean(state.error)} /><LoginFormPanelFieldsPassword visible={visible} onToggleVisible={() => setVisible((current) => !current)} hasError={Boolean(state.error)} />
      {state.error ? <p id="login-error" role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">{state.error}</p> : null}
      <LoginFormPanelFieldsSubmit pending={pending} /><LoginFormPanelFieldsFooter onRecover={onRecover} />
    </form>
  );
}
