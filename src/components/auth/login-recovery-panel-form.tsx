"use client";
import { useState, useActionState } from "react";
import { LoginRecoveryForm } from "@/components/auth/login-recovery-form";
import { requestPasswordReset, type RecoverState } from "@/server/auth";
export function LoginRecoveryPanelForm() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, { error: null, sent: false } satisfies RecoverState);
  const [email, setEmail] = useState(""), canSend = Boolean(email.trim() && email.includes("@"));
  return <LoginRecoveryForm formAction={formAction} pending={pending} state={state} email={email} setEmail={setEmail} canSend={canSend} />;
}
