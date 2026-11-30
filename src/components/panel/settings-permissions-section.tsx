import { hasPermission, type PanelAccess } from "@/server/panel-auth";

export function SettingsPermissionsSection({ access }: { access: PanelAccess }) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" aria-labelledby="alcance">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Permisos</p>
      <h2 id="alcance" className="mt-0.5 text-sm font-semibold">
        Qué puede esta sesión
      </h2>
      <p className="mt-1 text-sm text-muted">
        Esta sesión solo abre {access.tenantName} con el rol {access.roleLabel}. Pedidos, catálogo y agentes salen de
        esa tienda.
      </p>
      <p className="mt-2 text-sm text-muted">
        {hasPermission(access, "catalog_manage") || hasPermission(access, "orders_money")
          ? "Según tu rol puedes gestionar catálogo crítico y/o dinero de pedidos. El detalle se parametriza en Usuarios."
          : "Puedes seguir pedidos y operación diaria. Catálogo crítico, dinero y equipo los definen los roles en Usuarios."}
      </p>
    </section>
  );
}