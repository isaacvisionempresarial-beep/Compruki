import type { PanelAccess } from "@/server/panel-auth";

export function SettingsAccountSection({ access }: { access: PanelAccess }) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" aria-labelledby="cuenta">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Sesión</p>
      <h2 id="cuenta" className="mt-0.5 text-sm font-semibold">
        Cuenta
      </h2>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</dt>
          <dd className="mt-0.5 text-sm font-semibold">{access.tenantName}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Slug</dt>
          <dd className="mt-0.5 text-sm font-semibold">{access.tenantSlug}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Correo</dt>
          <dd className="mt-0.5 text-sm font-semibold">{access.email || "Sin correo"}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Rol</dt>
          <dd className="mt-0.5 text-sm font-semibold">{access.roleLabel}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Nombre en historial</dt>
          <dd className="mt-0.5 text-sm font-semibold">{access.actorName}</dd>
        </div>
      </dl>
    </section>
  );
}