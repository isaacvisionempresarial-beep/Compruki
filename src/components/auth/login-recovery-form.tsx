"use client";

import { inputClass, LoginField } from "@/components/auth/login-screen-shared";
import type { RecoverState } from "@/server/auth";

export function LoginRecoveryForm({
  formAction,
  pending,
  state,
  email,
  setEmail,
  canSend,
}: {
  formAction: (payload: FormData) => void;
  pending: boolean;
  state: RecoverState;
  email: string;
  setEmail: (value: string) => void;
  canSend: boolean;
}) {
  return (
    <form action={formAction} className="mt-5 space-y-3.5">
      <LoginField label="Correo" htmlFor="recovery-email">
        <input
          id="recovery-email"
          title="Escribirlo no envía el enlace ni cobra."
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={inputClass}
        />
      </LoginField>

      {state.sent ? (
        <p role="status" className="rounded-[12px] border border-line bg-subtle/70 px-3 py-2.5 text-sm leading-5 text-ink">
          Si el correo existe, recibirás el enlace. Ábrelo en este mismo navegador.
        </p>
      ) : null}
      {state.error ? (
        <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        title="Enviarlo no cobra ni cambia pedidos."
        disabled={!canSend || pending}
        className="inline-flex h-11 w-full items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-on-dark hover:bg-primary-soft active:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-55"
      >
        {pending ? "Enviando…" : state.sent ? "Volver a enviar" : "Enviar enlace"}
      </button>
    </form>
  );
}
