"use client";

import type { StoreIdentity } from "@/lib/store-identity";
import type { StoreIdentityState } from "@/server/store-identity";

export function StoreIdentityFormFieldsStatus({
  identity,
  state,
  pending,
}: {
  identity: StoreIdentity;
  state: StoreIdentityState;
  pending: boolean;
}) {
  return (
    <>
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          disabled={pending || !identity.tableReady}
          title="Guardarlo no conecta Dropi ni envía WhatsApp."
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          {pending ? "Guardando…" : "Guardar identidad"}
        </button>
      </nav>
      {state.error ? (
        <p role="alert" className="text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p role="status" className="text-sm font-medium text-accent-strong">
          {state.message}
        </p>
      ) : null}
    </>
  );
}
