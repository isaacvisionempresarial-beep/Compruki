import { DROPI_MCP_HOST, DROPI_OAUTH_HOST, type DropiConnectionState, type DropiQueuedJob } from "@/lib/dropi-provider";

export function ConnectionsRequirementsPanel({
  plannedDomain,
  connection,
  jobs,
}: {
  plannedDomain: string;
  connection: DropiConnectionState;
  jobs: DropiQueuedJob[];
}) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="para-conectar">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Requisitos</p>
      <h2 id="para-conectar" className="mt-0.5 text-sm font-semibold">
        Para poder conectar
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Dropi publica el ingreso en {DROPI_OAUTH_HOST} y el servidor en {DROPI_MCP_HOST}. Esta aplicación todavía no está registrada, así que conectar sigue bloqueado.
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        <li className="rounded-[10px] border border-line px-3 py-2">
          <p className="font-semibold">Contraseña</p>
          <p className="mt-0.5 text-xs leading-5 text-muted">Solo se escribe en {DROPI_OAUTH_HOST}. Aquí no hay campo de clave ni token guardado.</p>
        </li>
        <li className="rounded-[10px] border border-line px-3 py-2">
          <p className="font-semibold">Registro de esta aplicación</p>
          <p className="mt-0.5 text-xs leading-5 text-muted">
            Falta el client_id que Dropi tendría que entregar. Sin eso no se abre la autorización. El dominio previsto
            es {plannedDomain}.
          </p>
        </li>
        <li className="rounded-[10px] border border-line px-3 py-2">
          <p className="font-semibold">Cola de envío</p>
          <p className="mt-0.5 text-xs leading-5 text-muted">
            {connection.tableReady
              ? `${jobs.filter((job) => job.status === "bloqueado").length} bloqueados, ${jobs.filter((job) => job.status === "aviso").length} avisos y ${jobs.filter((job) => job.status === "conciliado").length} conciliados a mano. Ninguno se envía a Dropi.`
              : connection.detail}
          </p>
        </li>
      </ul>
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          disabled
          title="Sigue bloqueado: Dropi no registró esta aplicación. No pide la contraseña ni cobra."
          className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-canvas px-4 text-sm font-semibold text-muted"
        >
          Conectar cuenta
        </button>
      </nav>
      <p className="mt-2 text-xs leading-5 text-muted">{connection.detail}</p>
      {jobs.length > 0 ? (
        <ul className="mt-2 space-y-1 text-xs leading-5 text-muted">
          {jobs.slice(0, 5).map((job) => (
            <li key={job.orderId}>
              <span className="font-semibold text-ink">{job.orderNumber}</span> · {job.detail}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}