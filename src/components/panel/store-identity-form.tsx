"use client";

import { useActionState } from "react";
import { StoreIdentityFormFields } from "@/components/panel/store-identity-form-fields";
import { StoreIdentityFormReadonly } from "@/components/panel/store-identity-form-readonly";
import type { StoreIdentity } from "@/lib/store-identity";
import { updateStoreIdentityAction, type StoreIdentityState } from "@/server/store-identity";

const initial: StoreIdentityState = { error: null, message: null };

export function StoreIdentityForm({
  identity,
  canEdit,
}: {
  identity: StoreIdentity;
  canEdit: boolean;
}) {
  const [state, action, pending] = useActionState(updateStoreIdentityAction, initial);

  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" aria-labelledby="identidad-tienda">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda pública</p>
      <h2 id="identidad-tienda" className="mt-0.5 text-sm font-semibold">
        Identidad visible
      </h2>
      <p className="mt-1 text-sm text-muted">
        Nombre, frase y WhatsApp que ve el cliente. La marca COMPRUKI se mantiene. Guardar no conecta Dropi ni envía
        mensajes.
      </p>

      {!identity.tableReady ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          Falta supabase/migrations/015_store_identity.sql. Sin ella no se guarda la frase ni el WhatsApp.
        </p>
      ) : null}

      {!canEdit ? (
        <StoreIdentityFormReadonly identity={identity} />
      ) : (
        <form action={action} className="mt-3 space-y-3">
          <StoreIdentityFormFields identity={identity} pending={pending} state={state} />
        </form>
      )}
    </section>
  );
}
