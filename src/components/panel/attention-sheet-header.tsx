export function AttentionSheetHeader() {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Copia</p>
      <h3 id="hoja-atender-titulo" className="mt-0.5 text-sm font-semibold">
        Por atender · copiar a mano
      </h3>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Esto no es la lista de trabajo (esa está arriba). Aquí solo preparas texto para pegar en WhatsApp o Dropi. Copia{" "}
        <span className="font-semibold text-ink">un pedido</span> o, si lo necesitas, toda la cola. No envía mensajes ni
        crea el pedido en Dropi.
      </p>
    </>
  );
}
