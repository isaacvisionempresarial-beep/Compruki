"use client";

import { initialState, inputClass, LoginField } from "@/components/auth/login-screen-shared";
import { LoginFormPanelFieldsFooter } from "@/components/auth/login-form-panel-fields-footer";
import { LoginFormPanelFieldsPassword } from "@/components/auth/login-form-panel-fields-password";
import { LoginFormPanelFieldsSubmit } from "@/components/auth/login-form-panel-fields-submit";
import { signIn } from "@/server/auth";
import { useActionState, useState } from "react";

export function LoginFormPanelFields({ onRecover }: { onRecover: () => void }) {
  const [state, formAction, pending] = useActionState(signIn, initialState);
  const [visible, setVisible] = useState(false);

  return (
    <form action={formAction} className="mt-5 space-y-3.5">
      <LoginField label="Correo" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          defaultValue=""
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "login-error" : undefined}
          className={inputClass}
        />
      </LoginField>
      <LoginFormPanelFieldsPassword
        visible={visible}
        onToggleVisible={() => setVisible((current) => !current)}
        hasError={Boolean(state.error)}
      />
      {state.error ? (
        <p id="login-error" role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      <LoginFormPanelFieldsSubmit pending={pending} />
      <LoginFormPanelFieldsFooter onRecover={onRecover} />
    </form>
  );
}
