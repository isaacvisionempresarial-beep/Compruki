"use client";

import { LoginAccessAlert } from "@/components/auth/login-access-alert";
import { LoginFormPanelFields } from "@/components/auth/login-form-panel-fields";
export { LoginStoreCtaPanel } from "@/components/auth/login-form-store-cta-panel";

export function LoginFormPanel({
  onRecover,
  accessDenied,
  otherStore,
}: {
  onRecover: () => void;
  accessDenied?: boolean;
  otherStore?: boolean;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Equipo COMPRUKÍ</p>
      <h1 className="store-display mt-1 text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em]">
        Iniciar sesión
      </h1>
      <p className="mt-1.5 text-sm leading-5 text-muted">Entra al panel de tu tienda con tu correo.</p>

      {otherStore ? (
        <LoginAccessAlert
          message="Tu cuenta pertenece a otra tienda. Este panel solo abre COMPRUKÍ."
          actionLabel="Cerrar sesión"
        />
      ) : null}

      {accessDenied ? (
        <LoginAccessAlert
          message="Tu cuenta entró, pero aún no tiene membresía en COMPRUKÍ. Pide acceso al propietario o cierra sesión."
          actionLabel="Cerrar sesión"
        />
      ) : null}

      <LoginFormPanelFields onRecover={onRecover} />
    </>
  );
}