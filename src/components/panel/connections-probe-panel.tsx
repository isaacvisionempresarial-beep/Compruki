import type { DropiProbe } from "@/server/dropi-read";

export function ConnectionsProbePanel({
  probe,
  action,
  pending,
}: {
  probe: DropiProbe | null;
  action: (payload: FormData) => void;
  pending: boolean;
}) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="conexion-consulta">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Prueba</p>
      <h2 id="conexion-consulta" className="mt-0.5 text-sm font-semibold">
        Saludo al servidor
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Opcional. Solo prueba el saludo; no autoriza la cuenta. El total guardado no cambia.
      </p>
      <form action={action} className="contents">
        <nav aria-label="Consulta" className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
          <button
            type="submit"
            disabled={pending}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-canvas ${
              pending ? "cursor-wait opacity-70" : ""
            }`}
          >
            {pending ? "Consultando…" : "Probar saludo"}
          </button>
        </nav>
      </form>
      {probe ? (
        <p className="mt-3 text-sm leading-5 text-ink" role="status">
          {probe.detail}
        </p>
      ) : (
        <div className="mt-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm leading-5 text-muted">
            Todavía no hay un saludo en esta visita.
          </p>
        </div>
      )}
    </section>
  );
}