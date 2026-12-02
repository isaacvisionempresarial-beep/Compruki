"use client";

import { useState } from "react";
import { LoginScreenCardPanels } from "@/components/auth/login-screen-card-panels";
import type { LoginMode } from "@/components/auth/login-screen-shared";

type Props = { initialMode: LoginMode; linkError: boolean; accessDenied: boolean; otherStore: boolean };

export function LoginScreenCard({ initialMode, linkError, accessDenied, otherStore }: Props) {
  const [mode, setMode] = useState<LoginMode>(initialMode);

  return (
    <div className="rounded-[20px] border border-line/70 bg-card/95 px-5 py-6 shadow-[0_22px_48px_-30px_rgb(23_26_40/0.42)] backdrop-blur-[2px] sm:px-7 sm:py-7">
      <LoginScreenCardPanels mode={mode} setMode={setMode} linkError={linkError} accessDenied={accessDenied} otherStore={otherStore} />
    </div>
  );
}
