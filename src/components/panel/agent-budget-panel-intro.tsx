export function AgentBudgetPanelIntro() {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tope</p>
      <h2 id="presupuesto-ia" className="mt-0.5 text-base font-bold">
        Presupuesto y activación
      </h2>
      <p className="mt-1 text-sm text-muted">
        Activación y tope mensual por rol. Solo el propietario los cambia. Si un rol está apagado o sin presupuesto,
        Enrutar / Buscar / Generar / Calcular se cancelan. OpenAI solo se usa si hay clave y responde; si no, plantilla. El costo estimado no es dinero cobrado.
      </p>
    </>
  );
}
