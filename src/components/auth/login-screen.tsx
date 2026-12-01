"use client";

import { LoginDesktopHeroPanel, LoginMobileHeroPanel } from "@/components/auth/login-hero-panel";
import { LoginStoreCtaPanel } from "@/components/auth/login-form-panel";
import { LoginScreenCard } from "@/components/auth/login-screen-card";
import type { LoginMode } from "@/components/auth/login-screen-shared";

type Props = { initialMode?: LoginMode; linkError?: boolean; accessDenied?: boolean; otherStore?: boolean };

export function LoginScreen({ initialMode = "login", linkError = false, accessDenied = false, otherStore = false }: Props) {
  return (
    <div className="login-shell min-h-dvh lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(400px,0.85fr)]">
      <LoginDesktopHeroPanel />

      <main id="contenido" tabIndex={-1} className="relative flex min-h-dvh flex-col outline-none">
        <LoginMobileHeroPanel />

        <div className="login-form-panel relative flex flex-1 items-start px-5 py-7 sm:px-8 sm:py-10 lg:items-center lg:px-12">
          <div className="login-form-rise mx-auto w-full max-w-[400px]">
            <LoginScreenCard initialMode={initialMode} linkError={linkError} accessDenied={accessDenied} otherStore={otherStore} />

            <LoginStoreCtaPanel />
          </div>
        </div>
      </main>
    </div>
  );
}
