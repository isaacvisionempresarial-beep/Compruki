"use client";

export function ProductQuestionPanelIntro() {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pregunta</p>
      <h3 id="pregunta-producto" className="mt-0.5 text-sm font-semibold">
        Pregunta sobre este producto
      </h3>
      <p className="mt-1 text-xs leading-5 text-muted">
        Primero responde con lo de esta ficha. Si no alcanza, puedes enviarla a la tienda para revisión humana. No
        registra pedido y no cobra.
      </p>
    </>
  );
}
