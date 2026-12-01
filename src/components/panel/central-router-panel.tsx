import type { CentralRouteResult } from "@/server/agent-central";
import { CentralRouterPanelForm } from "@/components/panel/central-router-panel-form";
import { CentralRouterPanelResult } from "@/components/panel/central-router-panel-result";

export function CentralRouterPanel({
  route,
  defaultIntent = "",
  enabled = true,
  canTurnOn = false,
}: {
  route: CentralRouteResult | null;
  defaultIntent?: string;
  enabled?: boolean;
  canTurnOn?: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="central">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Enrutar</p>
      <h2 id="central" className="mt-0.5 text-base font-bold">
        COMPRUKI Central
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-01: si OpenAI responde, interpreta la intención; si no, usa reglas. Llama a Explorador, Analista y
        Creador (plantillas). Cada «Enrutar» deja una corrida y no escribe el catálogo ni cambia el precio. Sin Dropi en vivo.
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canTurnOn
            ? "AG-01 está apagado. Actívalo en Presupuesto y activación."
            : "AG-01 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}
      <CentralRouterPanelForm defaultIntent={defaultIntent} enabled={enabled} />
      {!route ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">Escribe una intención para ver el paquete coordinado.</p>
        </div>
      ) : (
        <CentralRouterPanelResult route={route} />
      )}
    </section>
  );
}
