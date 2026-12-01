import { DROPI_MCP_HOST, DROPI_OAUTH_HOST, type DropiConnectionState, type DropiQueuedJob } from "@/lib/dropi-provider";

export function ConnectionsRequirementsPanelList({
  plannedDomain,
  connection,
  jobs,
}: {
  plannedDomain: string;
  connection: DropiConnectionState;
  jobs: DropiQueuedJob[];
}) {
  return (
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
  );
}
