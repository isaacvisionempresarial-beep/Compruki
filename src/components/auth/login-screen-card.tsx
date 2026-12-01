"use client";

import { useState } from "react";
import { LoginFormPanel } from "@/components/auth/login-form-panel";
import { LoginNewPasswordPanel } from "@/components/auth/login-new-password-panel";
import { LoginRecoveryPanel } from "@/components/auth/login-recovery-panel";
import type { LoginMode } from "@/components/auth/login-screen-shared";

type Props = { initialMode: LoginMode; linkError: boolean; accessDenied: boolean; otherStore: boolean };

export function LoginScreenCard({ initialMode, linkError, accessDenied, otherStore }: Props) {
  const [mode, setMode] = useState<LoginMode>(initialMode);

  return (
    <div className="rounded-[20px] border border-line/70 bg-card/95 px-5 py-6 shadow-[0_22px_48px_-30px_rgb(23_26_40/0.42)] backdrop-blur-[2px] sm:px-7 sm:py-7">
      {mode === "login" ? <LoginFormPanel onRecover={() => setMode("recovery")} accessDenied={accessDenied} otherStore={otherStore} /> : null}
      {mode === "recovery" ? <LoginRecoveryPanel onBack={() => setMode("login")} linkError={linkError} /> : null}
      {mode === "nueva-clave" ? <LoginNewPasswordPanel onBack={() => setMode("login")} /> : null}
    </div>
  );
}
