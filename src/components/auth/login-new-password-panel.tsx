"use client";

import { useState, useActionState } from "react";
import { inputClass, LoginField } from "@/components/auth/login-screen-shared";
import { updatePassword, type UpdatePasswordState } from "@/server/auth";

export function LoginNewPasswordPanel({ onBack }: { onBack: () => void }) {
  const [state, formAction, pending] = useActionState(updatePassword, {
    error: null,
    ok: false,
  } satisfies UpdatePasswordState);
  const [email, setEmail] = useState("isaacvisionempresarial@gmail.com");
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [visible, setVisible] = useState(false);
  const canSave = password.length >= 8 && password === confirm;

  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Equipo COMPRUKÍ</p>
      <h1 className="store-display mt-1 text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em]">
        Nueva contraseña
      </h1>
      <p className="mt-1.5 text-sm leading-5 text-muted">
        Con el enlace basta la clave nueva. Si no, escribe también la actual.
      </p>

      <form action={formAction} className="mt-5 space-y-3.5">
        <LoginField label="Correo" htmlFor="new-email">
          <input
            id="new-email"
            title="Escribirlo no guarda la contraseña ni cobra."
            name="email"
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </LoginField>

        <LoginField label="Contraseña actual (opcional)" htmlFor="current-password">
          <input
            id="current-password"
            title="Escribirla no guarda la contraseña ni cobra."
            name="currentPassword"
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            className={inputClass}
          />
        </LoginField>

        <LoginField label="Nueva contraseña" htmlFor="new-password">
          <div className="relative">
            <input
              id="new-password"
              title="Escribirla no guarda la contraseña ni cobra."
              name="password"
              type={visible ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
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

        <LoginField label="Confirmar" htmlFor="confirm-password">
          <input
            id="confirm-password"
            title="Escribirla no guarda la contraseña ni cobra."
            name="confirm"
            type={visible ? "text" : "password"}
            autoComplete="new-password"
            required
            minLength={8}
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            className={inputClass}
          />
        </LoginField>

        {state.error ? (
          <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
            {state.error}
          </p>
        ) : null}

        <p className="text-xs leading-5 text-muted">
          {canSave ? "Al guardar entrarás al panel." : "Mínimo 8 caracteres y que coincidan."}
        </p>

        <button
          type="submit"
          title="Guardarla no cobra ni cambia pedidos."
          disabled={!canSave || pending}
          className="inline-flex h-11 w-full items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-on-dark hover:bg-primary-soft active:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-55"
        >
          {pending ? "Guardando…" : "Guardar y entrar"}
        </button>
      </form>

      <div className="mt-4 text-sm">
        <button type="button" title="Volver no guarda la contraseña ni cobra." className="font-semibold text-muted hover:text-ink" onClick={onBack}>
          Volver a iniciar sesión
        </button>
      </div>
    </>
  );
}