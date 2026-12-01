export function SaasGuidePanelOff({ canTurnOn }: { canTurnOn: boolean }) {
  return (
    <p role="status" className="mt-2 text-sm font-medium text-coral">
      {canTurnOn
        ? "AG-10 está apagado. Actívalo en Presupuesto y activación."
        : "AG-10 está apagado. Lo enciende el propietario en Presupuesto y activación."}
    </p>
  );
}