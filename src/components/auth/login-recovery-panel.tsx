"use client";

import Link from "next/link";
import { useState, useActionState } from "react";
import { LoginRecoveryForm } from "@/components/auth/login-recovery-form";
import { requestPasswordReset, type RecoverState } from "@/server/auth";

export function LoginRecoveryPanel({ onBack, linkError }: { onBack: () => void; linkError?: boolean }) {
  const [state, formAction, pending] = useActionState(requestPasswordReset, {
    error: null,
    sent: false,
  } satisfies RecoverState);
  const [email, setEmail] = useState("");
  const canSend = Boolean(email.trim() && email.includes("@"));

  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Equipo COMPRUKÍ</p>
      <h1 className="store-display mt-1 text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em]">
        Recuperar acceso
      </h1>
      <p className="mt-1.5 text-sm leading-5 text-muted">Te enviamos un enlace para elegir la nueva contraseña.</p>

      {linkError ? (
        <p role="alert" className="mt-4 rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          El enlace no se pudo usar. Pide uno nuevo o cambia la contraseña con tu clave actual.
        </p>
      ) : null}

      <LoginRecoveryForm
        formAction={formAction}
        pending={pending}
        state={state}
        email={email}
        setEmail={setEmail}
        canSend={canSend}
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
        <Link
          href="/ingresar?modo=nueva-clave"
          target="_self"
          title="Abrirla no guarda la contraseña ni cobra."
          className="font-semibold text-accent-strong hover:underline"
        >
          Ya tengo el enlace
        </Link>
        <button type="button" title="Volver no envía el enlace ni cobra." className="font-semibold text-muted hover:text-ink" onClick={onBack}>
          Volver
        </button>
      </div>
    </>
  );
}
