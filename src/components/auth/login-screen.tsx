"use client";

import { LoginDesktopHeroPanel, LoginMobileHeroPanel } from "@/components/auth/login-hero-panel";
import { LoginScreenFormPanel } from "@/components/auth/login-screen-form-panel";
import type { LoginMode } from "@/components/auth/login-screen-shared";

type Props = { initialMode?: LoginMode; linkError?: boolean; accessDenied?: boolean; otherStore?: boolean };

export function LoginScreen({ initialMode = "login", linkError = false, accessDenied = false, otherStore = false }: Props) {
  return (
    <div className="login-shell min-h-dvh lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(400px,0.85fr)]">
      <LoginDesktopHeroPanel />

      <main id="contenido" tabIndex={-1} className="relative flex min-h-dvh flex-col outline-none">
        <LoginMobileHeroPanel />

        <LoginScreenFormPanel initialMode={initialMode} linkError={linkError} accessDenied={accessDenied} otherStore={otherStore} />
      </main>
    </div>
  );
}
