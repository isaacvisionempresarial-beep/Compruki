export function ProductQuestionAskNav({ canAsk }: { canAsk: boolean }) {
  return (
    <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
      <button type="submit" disabled={!canAsk} title="Preguntar responde con la ficha. No crea pedido ni cobra."
        className="inline-flex h-9 w-full items-center justify-center sm:w-auto sm:min-w-56 rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-55">Preguntar</button>
    </nav>
  );
}
