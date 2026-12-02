"use client";

import { LoginFormPanel } from "@/components/auth/login-form-panel";
import { LoginNewPasswordPanel } from "@/components/auth/login-new-password-panel";
import { LoginRecoveryPanel } from "@/components/auth/login-recovery-panel";
import type { LoginMode } from "@/components/auth/login-screen-shared";

type Props = { mode: LoginMode; setMode: (mode: LoginMode) => void; linkError: boolean; accessDenied: boolean; otherStore: boolean };

export function LoginScreenCardPanels({ mode, setMode, linkError, accessDenied, otherStore }: Props) {
  return (
    <>
      {mode === "login" ? <LoginFormPanel onRecover={() => setMode("recovery")} accessDenied={accessDenied} otherStore={otherStore} /> : null}
      {mode === "recovery" ? <LoginRecoveryPanel onBack={() => setMode("login")} linkError={linkError} /> : null}
      {mode === "nueva-clave" ? <LoginNewPasswordPanel onBack={() => setMode("login")} /> : null}
    </>);
}
