"use client";

import { useState } from "react";
import { LoginDesktopHeroPanel, LoginMobileHeroPanel } from "@/components/auth/login-hero-panel";
import { LoginFormPanel, LoginStoreCtaPanel } from "@/components/auth/login-form-panel";
import { LoginNewPasswordPanel } from "@/components/auth/login-new-password-panel";
import { LoginRecoveryPanel } from "@/components/auth/login-recovery-panel";
import type { LoginMode } from "@/components/auth/login-screen-shared";

export function LoginScreen({
  initialMode = "login",
  linkError = false,
  accessDenied = false,
  otherStore = false,
}: {
  initialMode?: LoginMode;
  linkError?: boolean;
  accessDenied?: boolean;
  otherStore?: boolean;
}) {
  const [mode, setMode] = useState<LoginMode>(initialMode);

  return (
    <div className="login-shell min-h-dvh lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(400px,0.85fr)]">
      <LoginDesktopHeroPanel />

      <main id="contenido" tabIndex={-1} className="relative flex min-h-dvh flex-col outline-none">
        <LoginMobileHeroPanel />

        <div className="login-form-panel relative flex flex-1 items-start px-5 py-7 sm:px-8 sm:py-10 lg:items-center lg:px-12">
          <div className="login-form-rise mx-auto w-full max-w-[400px]">
            <div className="rounded-[20px] border border-line/70 bg-card/95 px-5 py-6 shadow-[0_22px_48px_-30px_rgb(23_26_40/0.42)] backdrop-blur-[2px] sm:px-7 sm:py-7">
              {mode === "login" ? (
                <LoginFormPanel onRecover={() => setMode("recovery")} accessDenied={accessDenied} otherStore={otherStore} />
              ) : null}
              {mode === "recovery" ? <LoginRecoveryPanel onBack={() => setMode("login")} linkError={linkError} /> : null}
              {mode === "nueva-clave" ? <LoginNewPasswordPanel onBack={() => setMode("login")} /> : null}
            </div>

            <LoginStoreCtaPanel />
          </div>
        </div>
      </main>
    </div>
  );
}