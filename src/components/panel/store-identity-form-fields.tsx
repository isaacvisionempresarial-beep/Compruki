"use client";

import type { StoreIdentity } from "@/lib/store-identity";
import type { StoreIdentityState } from "@/server/store-identity";

export function StoreIdentityFormFields({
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
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Nombre de la tienda</span>
        <input
          name="name"
          required
          maxLength={80}
          defaultValue={identity.name}
          className="h-10 w-full rounded-[10px] border border-line bg-canvas px-3 text-sm focus:border-accent focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Frase pública</span>
        <textarea
          name="tagline"
          rows={3}
          maxLength={220}
          defaultValue={identity.tagline}
          placeholder="Ej. Ropa y accesorios. Pagas al recibir. El envío se acuerda aparte."
          className="w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm focus:border-accent focus:outline-none"
        />
        <span className="mt-1 block text-xs text-muted">Vacío: se usa el texto por defecto de COMPRUKI.</span>
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">WhatsApp de contacto</span>
        <input
          name="whatsapp"
          inputMode="tel"
          maxLength={14}
          defaultValue={identity.whatsapp}
          placeholder="3001234567"
          className="h-10 w-full rounded-[10px] border border-line bg-canvas px-3 text-sm focus:border-accent focus:outline-none"
        />
        <span className="mt-1 block text-xs text-muted">
          10 dígitos que empiecen en 3. Vacío: sin botón. Abrirlo es a mano; Compruki no envía.
        </span>
      </label>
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
