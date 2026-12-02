import { AccountField, fieldClass } from "@/components/store/account-screen-shared";

export function AccountAuthNewPasswordBody({ error, pending }: { error: string | null; pending: boolean }) {
  return (
    <>
      <AccountField label="Nueva contraseña" htmlFor="new-password"><input id="new-password" name="password" type="password" required minLength={8} autoComplete="new-password" className={fieldClass} /></AccountField>
      <AccountField label="Confirmar" htmlFor="new-confirm"><input id="new-confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" className={fieldClass} /></AccountField>
      {error ? <p role="alert" className="text-sm font-semibold text-danger">{error}</p> : null}
      <button type="submit" disabled={pending} className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait">Guardar clave</button>
    </>
  );
}
