"use client";

import Link from "next/link";
import { initialState, inputClass, LoginField } from "@/components/auth/login-screen-shared";
import { signIn } from "@/server/auth";
import { useActionState, useState } from "react";

export function LoginFormPanelFields({ onRecover }: { onRecover: () => void }) {
  const [state, formAction, pending] = useActionState(signIn, initialState);
  const [visible, setVisible] = useState(false);

  return (
    <form action={formAction} className="mt-5 space-y-3.5">
      <LoginField label="Correo" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          defaultValue=""
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "login-error" : undefined}
          className={inputClass}
        />
      </LoginField>

      <LoginField label="Contraseña" htmlFor="password">
        <div className="relative">
          <input
            id="password"
            title="Escribirla no cobra ni cambia pedidos."
            name="password"
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            required
            defaultValue=""
            aria-invalid={state.error ? true : undefined}
            aria-describedby={state.error ? "login-error" : undefined}
            className={`${inputClass} pr-20`}
          />
          <button
            type="button"
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded-[8px] px-2 py-1 text-xs font-semibold text-accent-strong hover:bg-accent-tint"
            aria-pressed={visible}
            title="Mostrarla u ocultarla no cobra ni cambia pedidos."
            onClick={() => setVisible((current) => !current)}
          >
            {visible ? "Ocultar" : "Mostrar"}
          </button>
        </div>
      </LoginField>

      {state.error ? (
        <p id="login-error" role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        title="Entrar no cobra ni cambia pedidos."
        className={`mt-2 inline-flex h-11 w-full items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-on-dark transition-colors hover:bg-primary-soft active:bg-primary-dark ${
          pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
        }`}
        disabled={pending}
      >
        {pending ? "Entrando…" : "Entrar al panel"}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line/80 pt-4 text-sm">
        <Link
          href="/ingresar?modo=nueva-clave"
          target="_self"
          className="font-semibold text-accent-strong hover:underline"
        >
          Cambiar contraseña
        </Link>
        <button
          type="button"
          title="Abrirlo no envía el enlace ni cobra."
          className="font-semibold text-muted hover:text-ink"
          onClick={onRecover}
        >
          Olvidé mi acceso
        </button>
      </div>
    </form>
  );
}