import type { DropiProbe } from "@/server/dropi-read";

export function ConnectionsProbePanelResult({ probe }: { probe: DropiProbe | null }) {
  if (probe) {
    return (
      <p className="mt-3 text-sm leading-5 text-ink" role="status">
        {probe.detail}
      </p>
    );
  }
  return (
    <div className="mt-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm leading-5 text-muted">Todavía no hay un saludo en esta visita.</p>
    </div>
  );
}
