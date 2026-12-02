import { GoogleSignInButton } from "@/components/store/account-auth-google-button";
import { AccountAuthLoginFormFields } from "@/components/store/account-auth-login-form-fields";

export function AccountAuthLoginView({ nextPath, action, error, pending, onRegister, onRecover }: { nextPath: string; action: (payload: FormData) => void; error: string | null; pending: boolean; onRegister: () => void; onRecover: () => void }) {
  return (
    <div className="mt-4 grid gap-3">
      <GoogleSignInButton nextPath={nextPath} /><p className="text-center text-[10px] font-bold tracking-[0.08em] text-muted uppercase">o con correo</p>
      <form action={action} className="grid gap-3"><AccountAuthLoginFormFields nextPath={nextPath} error={error} pending={pending} /></form>
      <nav className="flex flex-wrap gap-3 text-sm font-semibold">
        <button type="button" className="text-accent-strong underline-offset-2 hover:underline" onClick={onRegister}>Crear cuenta</button><button type="button" className="text-muted underline-offset-2 hover:underline" onClick={onRecover}>Olvidé la clave</button>
      </nav>
    </div>
  );
}
