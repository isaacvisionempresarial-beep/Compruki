import { LoginAccessAlert } from "@/components/auth/login-access-alert";
export function LoginFormPanelAlerts({ accessDenied, otherStore }: { accessDenied?: boolean; otherStore?: boolean }) {
  return (
    <>
      {otherStore ? <LoginAccessAlert message="Tu cuenta pertenece a otra tienda. Este panel solo abre COMPRUKÍ." actionLabel="Cerrar sesión" /> : null}
      {accessDenied ? (
        <LoginAccessAlert
          message="Tu cuenta entró, pero aún no tiene membresía en COMPRUKÍ. Pide acceso al propietario o cierra sesión."
          actionLabel="Cerrar sesión"
        />
      ) : null}
    </>
  );
}
