"use client";

import type { RecoverState } from "@/server/auth";

export function LoginRecoveryFormStatus({ state }: { state: RecoverState }) {
  return (
    <>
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
    </>
  );
}
