"use client";
import { LoginRecoveryPanelForm } from "@/components/auth/login-recovery-panel-form";
import { LoginRecoveryPanelHeader } from "@/components/auth/login-recovery-panel-header";
import { LoginRecoveryPanelLinks } from "@/components/auth/login-recovery-panel-links";
export function LoginRecoveryPanel({ onBack, linkError }: { onBack: () => void; linkError?: boolean }) {
  return (
    <>
      <LoginRecoveryPanelHeader linkError={linkError} />
      <LoginRecoveryPanelForm />
      <LoginRecoveryPanelLinks onBack={onBack} />
    </>
  );
}
