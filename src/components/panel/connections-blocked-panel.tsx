import { DROPI_CAPABILITIES, blockedDropiAnswer } from "@/lib/dropi-provider";
import { cx } from "@/lib/cx";
import { capabilityGrid } from "@/components/panel/connections-screen-shared";

export function ConnectionsBlockedPanel() {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="consultas-bloqueadas">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Bloqueadas</p>
      <h2 id="consultas-bloqueadas" className="mt-0.5 text-sm font-semibold">
        Consultas bloqueadas
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        El servidor oficial pidió autorización y esta aplicación no la tiene.
      </p>
      <div className="mt-3 overflow-hidden rounded-[10px] border border-line">
        <div
          className={cx(
            "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
            capabilityGrid,
          )}
        >
          <span>Consulta</span>
          <span>Estado</span>
          <span>Detalle</span>
        </div>
        <ul className="divide-y divide-line">
          {DROPI_CAPABILITIES.map((item) => {
            const answer = blockedDropiAnswer(item.id);
            return (
              <li key={item.id} className={cx("grid items-start gap-2 px-3 py-2 text-sm md:gap-4", capabilityGrid)}>
                <span>
                  <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                    Consulta
                  </span>
                  <span className="font-semibold">{item.label}</span>
                </span>
                <span>
                  <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                    Estado
                  </span>
                  <span className="font-semibold text-warning">Bloqueada</span>
                </span>
                <span className="text-muted">
                  <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                    Detalle
                  </span>
                  {answer.detail}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}