import Link from "next/link";

export function ConnectionsPlatformPanelAgents() {
  return (
    <li className="rounded-[10px] border border-line px-3 py-2 sm:col-span-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Agentes prioritarios</p>
      <p className="mt-0.5 font-semibold">Modo determinista</p>
      <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link
          href="/panel/agentes"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Abrir centro de agentes
        </Link>
      </nav>
    </li>
  );
}