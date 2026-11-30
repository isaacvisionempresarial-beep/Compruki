"use client";

import { useActionState } from "react";
import {
  customerGoogleSignInAction,
  customerRecoverAction,
  customerSignInAction,
  customerSignUpAction,
  customerUpdatePasswordAction,
} from "@/server/customer-auth-actions";
import { AccountField, fieldClass, initial } from "@/components/store/account-screen-shared";

function GoogleGMark() {
  return (
    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white shadow-sm" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 48 48" focusable="false">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
    </span>
  );
}

function GoogleSignInButton({ nextPath }: { nextPath: string }) {
  return (
    <form action={customerGoogleSignInAction}>
      <input type="hidden" name="next" value={nextPath} />
      <button
        type="submit"
        title="Abre Google para entrar. No cobra."
        className="inline-flex h-11 w-full items-center gap-3 rounded-full bg-[#4285F4] px-2 pr-4 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] transition-[filter,transform] hover:brightness-105 active:translate-y-px"
      >
        <GoogleGMark />
        <span className="flex-1 text-center pr-7">Continuar con Google</span>
      </button>
    </form>
  );
}

export function AccountAuthLogin({
  nextPath,
  onRegister,
  onRecover,
}: {
  nextPath: string;
  onRegister: () => void;
  onRecover: () => void;
}) {
  const [state, action, pending] = useActionState(customerSignInAction, initial);
  return (
    <div className="mt-4 grid gap-3">
      <GoogleSignInButton nextPath={nextPath} />
      <p className="text-center text-[10px] font-bold tracking-[0.08em] text-muted uppercase">o con correo</p>
      <form action={action} className="grid gap-3">
        <input type="hidden" name="next" value={nextPath} />
        <AccountField label="Correo" htmlFor="login-email">
          <input id="login-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </AccountField>
        <AccountField label="Contraseña" htmlFor="login-password">
          <input id="login-password" name="password" type="password" required autoComplete="current-password" className={fieldClass} />
        </AccountField>
        {state.error ? (
          <p role="alert" className="text-sm font-semibold text-danger">
            {state.error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait"
        >
          Entrar
        </button>
      </form>
      <nav className="flex flex-wrap gap-3 text-sm font-semibold">
        <button type="button" className="text-accent-strong underline-offset-2 hover:underline" onClick={onRegister}>
          Crear cuenta
        </button>
        <button type="button" className="text-muted underline-offset-2 hover:underline" onClick={onRecover}>
          Olvidé la clave
        </button>
      </nav>
    </div>
  );
}

export function AccountAuthRegister({ nextPath, onLogin }: { nextPath: string; onLogin: () => void }) {
  const [state, action, pending] = useActionState(customerSignUpAction, initial);
  return (
    <div className="mt-4 grid gap-3">
      <GoogleSignInButton nextPath={nextPath} />
      <form action={action} className="grid gap-3">
        <input type="hidden" name="next" value={nextPath} />
        <AccountField label="Nombre" htmlFor="reg-name">
          <input id="reg-name" name="name" autoComplete="name" className={fieldClass} />
        </AccountField>
        <AccountField label="Correo" htmlFor="reg-email">
          <input id="reg-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </AccountField>
        <AccountField label="Contraseña" htmlFor="reg-password" hint="Mínimo 8 caracteres.">
          <input id="reg-password" name="password" type="password" required autoComplete="new-password" minLength={8} className={fieldClass} />
        </AccountField>
        {state.error ? (
          <p role="alert" className="text-sm font-semibold text-danger">
            {state.error}
          </p>
        ) : null}
        {state.message ? (
          <p role="status" className="text-sm text-accent-strong">
            {state.message}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait"
        >
          Crear cuenta
        </button>
      </form>
      <button type="button" className="text-sm font-semibold text-accent-strong underline-offset-2 hover:underline" onClick={onLogin}>
        Ya tengo cuenta
      </button>
    </div>
  );
}

export function AccountAuthRecover({ onBack }: { onBack: () => void }) {
  const [state, action, pending] = useActionState(customerRecoverAction, initial);
  return (
    <form action={action} className="mt-4 grid gap-3">
      <AccountField label="Correo" htmlFor="rec-email">
        <input id="rec-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
      </AccountField>
      {state.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p role="status" className="text-sm text-accent-strong">
          {state.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait"
      >
        Enviar enlace
      </button>
      <button type="button" className="text-sm font-semibold text-muted underline-offset-2 hover:underline" onClick={onBack}>
        Volver
      </button>
    </form>
  );
}

export function AccountAuthNewPassword() {
  const [state, action, pending] = useActionState(customerUpdatePasswordAction, initial);
  return (
    <form action={action} className="mt-4 grid gap-3">
      <AccountField label="Nueva contraseña" htmlFor="new-password">
        <input id="new-password" name="password" type="password" required minLength={8} autoComplete="new-password" className={fieldClass} />
      </AccountField>
      <AccountField label="Confirmar" htmlFor="new-confirm">
        <input id="new-confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" className={fieldClass} />
      </AccountField>
      {state.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark disabled:cursor-wait"
      >
        Guardar clave
      </button>
    </form>
  );
}