import type { CustomerAuthState } from "@/server/customer-auth-actions";
import { AccountField, fieldClass } from "@/components/store/account-screen-shared";
export function AccountAuthRegisterFields({ nextPath, state }: { nextPath: string; state: CustomerAuthState }) {
  return (
    <>
      <input type="hidden" name="next" value={nextPath} />
      <AccountField label="Nombre" htmlFor="reg-name"><input id="reg-name" name="name" autoComplete="name" className={fieldClass} /></AccountField>
      <AccountField label="Correo" htmlFor="reg-email"><input id="reg-email" name="email" type="email" required autoComplete="email" className={fieldClass} /></AccountField>
      <AccountField label="Contraseña" htmlFor="reg-password" hint="Mínimo 8 caracteres."><input id="reg-password" name="password" type="password" required autoComplete="new-password" minLength={8} className={fieldClass} /></AccountField>
      {state.error ? <p role="alert" className="text-sm font-semibold text-danger">{state.error}</p> : null}
      {state.message ? <p role="status" className="text-sm text-accent-strong">{state.message}</p> : null}
    </>
  );
}
