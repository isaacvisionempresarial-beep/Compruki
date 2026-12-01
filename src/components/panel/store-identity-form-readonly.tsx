import type { StoreIdentity } from "@/lib/store-identity";

export function StoreIdentityFormReadonly({ identity }: { identity: StoreIdentity }) {
  return (
    <dl className="mt-3 grid gap-3 sm:grid-cols-2">
      <div>
        <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Nombre</dt>
        <dd className="mt-0.5 text-sm font-semibold">{identity.name}</dd>
      </div>
      <div>
        <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">WhatsApp</dt>
        <dd className="mt-0.5 text-sm font-semibold">{identity.whatsapp || "Sin celular"}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Frase</dt>
        <dd className="mt-0.5 text-sm text-muted">{identity.tagline || "Usa el texto por defecto de la tienda."}</dd>
      </div>
      <p className="sm:col-span-2 text-sm text-muted">Solo el propietario guarda estos datos.</p>
    </dl>
  );
}
