"use client";

import Link from "next/link";
import { useState, useActionState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { LoginAccessAlert } from "@/components/auth/login-access-alert";
import { initialState, inputClass, LoginField } from "@/components/auth/login-screen-shared";
import { signIn } from "@/server/auth";

export function LoginFormPanel({
  onRecover,
  accessDenied,
  otherStore,
}: {
  onRecover: () => void;
  accessDenied?: boolean;
  otherStore?: boolean;
}) {
  const [state, formAction, pending] = useActionState(signIn, initialState);
  const [visible, setVisible] = useState(false);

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
    </>
  );
}

export function LoginStoreCtaPanel() {
  return (
  <>
    <Link
      href="/tienda"
      target="_self"
      className="login-store-cta group mt-4 block overflow-hidden rounded-[18px] border border-line/80 bg-card/90 shadow-[0_14px_32px_-28px_rgb(23_26_40/0.4)] transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-[0_18px_36px_-26px_rgb(37_199_165/0.45)]"
      title="Abrir la tienda pública"
    >
      <span className="flex items-center gap-3 bg-[linear-gradient(120deg,#222638_0%,#2c334c_55%,#1f6f5c_140%)] px-4 py-3.5">
        <BrandLogo onDark className="h-8 max-w-[10.5rem]" />
        <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-primary-dark transition-transform group-hover:translate-x-0.5">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <span className="block px-4 py-3">
        <span className="block text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">
          Tienda online
        </span>
        <span className="store-display mt-0.5 block text-[1.08rem] leading-tight font-extrabold tracking-[-0.02em] text-ink">
          Entrar a la tienda
        </span>
        <span className="mt-0.5 block text-xs leading-4 text-muted">
          Catálogo y compras para tus clientes. Sin entrar al panel.
        </span>
      </span>
    </Link>

    <p className="mt-4 text-center text-xs leading-5 text-muted">
      El panel es para tu equipo. La tienda es para tus compradores.
    </p>
  </>
  );
}