"use client";

import { LoginNewPasswordPanelForm } from "@/components/auth/login-new-password-panel-form";
import { LoginNewPasswordBack } from "@/components/auth/login-new-password-panel-footer";
import { LoginNewPasswordPanelIntro } from "@/components/auth/login-new-password-panel-intro";

export function LoginNewPasswordPanel({ onBack }: { onBack: () => void }) {
  return (
    <>
      <LoginNewPasswordPanelIntro />
      <LoginNewPasswordPanelForm />
      <LoginNewPasswordBack onBack={onBack} />
    </>
  );
}
