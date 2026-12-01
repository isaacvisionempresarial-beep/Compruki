import Link from "next/link";

export function AgentsAnalystPanelIntro({ canApproveCatalog }: { canApproveCatalog: boolean }) {
  return (
    <p className="mt-1 text-sm text-muted">
      AG-04: cifras locales siempre; si OpenAI responde, añade una lectura corta. También en{" "}
      <Link href="/panel/rentabilidad" className="font-semibold text-accent-strong">Rentabilidad</Link>
      . «Calcular» solo lee y deja corrida auditable: no cambia el precio
      {canApproveCatalog ? "" : " (lo guarda el propietario)"} ni el costo del pedido. No es utilidad realizada.
    </p>
  );
}
