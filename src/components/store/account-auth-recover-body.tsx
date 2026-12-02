import { AccountField, fieldClass } from "@/components/store/account-screen-shared";

export function AccountAuthRecoverBody({ error, message, pending, onBack }: { error: string | null; message: string | null; pending: boolean; onBack: () => void }) {
  return (
    <>
      <AccountField label="Correo" htmlFor="rec-email"><input id="rec-email" name="email" type="email" required autoComplete="email" className={fieldClass} /></AccountField>
      {error ? <p role="alert" className="text-sm font-semibold text-danger">{error}</p> : null}
      {message ? <p role="status" className="text-sm text-accent-strong">{message}</p> : null}
      <button type="submit" disabled={pending} className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait">Enviar enlace</button>
      <button type="button" className="text-sm font-semibold text-muted underline-offset-2 hover:underline" onClick={onBack}>Volver</button>
    </>
  );
}
