"use client";

export function ContentCreatorPanelHeader({
  canTurnOn,
  enabled,
}: {
  canTurnOn: boolean;
  enabled: boolean;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Borradores</p>
      <h2 id="creador" className="mt-0.5 text-base font-bold">
        Creador de contenido
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-03: si OpenAI responde, arma borradores con el modelo; si no, usa plantilla. Solo hechos del catálogo.
        Generar o guardar deja corrida en el historial. Generar no publica. Guardar no cambia el
        precio de la ficha.{" "}
        {canTurnOn
          ? "El borrador espera tu aprobación para escribirse en el catálogo."
          : "No escribe el catálogo. Lo aprueba el propietario."}
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canTurnOn
            ? "AG-03 está apagado. Actívalo en Presupuesto y activación."
            : "AG-03 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}
    </>
  );
}
