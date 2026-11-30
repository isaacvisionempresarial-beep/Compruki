import { hasPermission, type PanelAccess } from "@/server/panel-auth";

export function SettingsBackupSection({ access }: { access: PanelAccess }) {
  return (
    <section className="elevate-1 mt-4 rounded-[14px] border border-line bg-card px-4 py-3" aria-labelledby="backup">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Copia</p>
      <h2 id="backup" className="mt-0.5 text-sm font-semibold">
        Respaldo de esta tienda
      </h2>
      <p className="mt-1 text-sm text-muted">
        Copia de los pedidos y las fichas guardados en {access.tenantName}. El total guardado y el margen van en columnas
        distintas. No incluye el enlace secreto del cliente.No envía nada a Dropi.
      </p>
      {hasPermission(access, "backups") ? (
        <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
          <a
            href="/panel/respaldo/pedidos"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Pedidos
          </a>
          <a
            href="/panel/respaldo/catalogo"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Fichas
          </a>
        </nav>
      ) : (
        <p className="mt-3 text-sm text-muted">Tu rol no incluye descargas de respaldo.</p>
      )}
    </section>
  );
}