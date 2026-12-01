import type { PanelAccess } from "@/server/panel-auth";

const dt = "text-[10px] font-bold tracking-[0.08em] text-muted uppercase";
const dd = "mt-0.5 text-sm font-semibold";

export function SettingsAccountSection({ access }: { access: PanelAccess }) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" aria-labelledby="cuenta">
      <p className={dt}>Sesión</p>
      <h2 id="cuenta" className="mt-0.5 text-sm font-semibold">Cuenta</h2>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        <div><dt className={dt}>Tienda</dt><dd className={dd}>{access.tenantName}</dd></div>
        <div><dt className={dt}>Slug</dt><dd className={dd}>{access.tenantSlug}</dd></div>
        <div><dt className={dt}>Correo</dt><dd className={dd}>{access.email || "Sin correo"}</dd></div>
        <div><dt className={dt}>Rol</dt><dd className={dd}>{access.roleLabel}</dd></div>
        <div className="sm:col-span-2"><dt className={dt}>Nombre en historial</dt><dd className={dd}>{access.actorName}</dd></div>
      </dl>
    </section>
  );
}
