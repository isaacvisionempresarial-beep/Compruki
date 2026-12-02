"use client";
import { LoginNewPasswordPanelFields } from "@/components/auth/login-new-password-panel-fields";
import { LoginNewPasswordSubmit } from "@/components/auth/login-new-password-panel-footer";
import { useLoginNewPasswordState } from "@/components/auth/login-new-password-panel-state";
export function LoginNewPasswordPanelForm() {
  const { state, formAction, pending, fields, canSave } = useLoginNewPasswordState();
  return (
    <form action={formAction} className="mt-5 space-y-3.5">
      <LoginNewPasswordPanelFields {...fields} />
      {state.error ? <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">{state.error}</p> : null}
      <LoginNewPasswordSubmit canSave={canSave} pending={pending} />
    </form>
  );
}
