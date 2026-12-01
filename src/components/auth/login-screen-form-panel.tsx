"use client";

import { LoginStoreCtaPanel } from "@/components/auth/login-form-panel";
import { LoginScreenCard } from "@/components/auth/login-screen-card";
import type { LoginMode } from "@/components/auth/login-screen-shared";

type Props = { initialMode: LoginMode; linkError: boolean; accessDenied: boolean; otherStore: boolean };

export function LoginScreenFormPanel({ initialMode, linkError, accessDenied, otherStore }: Props) {
  return (
    <div className="login-form-panel relative flex flex-1 items-start px-5 py-7 sm:px-8 sm:py-10 lg:items-center lg:px-12">
      <div className="login-form-rise mx-auto w-full max-w-[400px]">
        <LoginScreenCard initialMode={initialMode} linkError={linkError} accessDenied={accessDenied} otherStore={otherStore} />

        <LoginStoreCtaPanel />
      </div>
    </div>
  );
}
