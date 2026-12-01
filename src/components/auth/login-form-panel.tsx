"use client";
import { LoginFormPanelAlerts } from "@/components/auth/login-form-panel-alerts";
import { LoginFormPanelFields } from "@/components/auth/login-form-panel-fields";
export { LoginStoreCtaPanel } from "@/components/auth/login-form-store-cta-panel";
export function LoginFormPanel({ onRecover, accessDenied, otherStore }: { onRecover: () => void; accessDenied?: boolean; otherStore?: boolean }) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Equipo COMPRUKÍ</p>
      <h1 className="store-display mt-1 text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em]">Iniciar sesión</h1>
      <p className="mt-1.5 text-sm leading-5 text-muted">Entra al panel de tu tienda con tu correo.</p>
      <LoginFormPanelAlerts accessDenied={accessDenied} otherStore={otherStore} />
      <LoginFormPanelFields onRecover={onRecover} />
    </>
  );
}
