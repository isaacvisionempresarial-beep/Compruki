export function AgentsAnalystPanelDisabledNotice({ canApproveCatalog }: { canApproveCatalog: boolean }) {
  return (
    <p role="status" className="mt-2 text-sm font-medium text-coral">
      {canApproveCatalog
        ? "AG-04 está apagado. Actívalo en Presupuesto y activación."
        : "AG-04 está apagado. Lo enciende el propietario en Presupuesto y activación."}
    </p>
  );
}