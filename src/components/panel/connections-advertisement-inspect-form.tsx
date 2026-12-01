export function ConnectionsAdvertisementInspectForm({ inspect, inspecting }: { inspect: (payload: FormData) => void; inspecting: boolean }) {
  return (
    <form action={inspect} className="contents">
      <nav aria-label="Consulta" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button type="submit" title="No autoriza la cuenta ni pide la contraseña." disabled={inspecting} className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-canvas ${inspecting ? "cursor-wait opacity-70" : ""}`} >
          {inspecting ? "Consultando…" : "Ver anuncio oficial"}
        </button>
      </nav>
    </form>
  );
}
