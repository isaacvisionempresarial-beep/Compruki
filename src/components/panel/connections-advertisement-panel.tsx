import type { DropiAdvertisement } from "@/server/dropi-read";
import { ConnectionsAdvertisementInspectForm } from "@/components/panel/connections-advertisement-inspect-form";

export function ConnectionsAdvertisementPanel({ advertisement, inspect, inspecting }: { advertisement: DropiAdvertisement | null; inspect: (payload: FormData) => void; inspecting: boolean; }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="conexion-anuncio">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso</p>
      <h2 id="conexion-anuncio" className="mt-0.5 text-sm font-semibold">Qué anuncia el servidor</h2>
      <p className="mt-1 text-xs leading-5 text-muted">Lee el aviso público de autorización. No abre el ingreso ni pide la contraseña. El total guardado no cambia.</p>
      <ConnectionsAdvertisementInspectForm inspect={inspect} inspecting={inspecting} />
      {advertisement?.detail ? (<p className="mt-3 text-sm leading-5 text-ink" role="status">{advertisement.detail}</p>) : (
        <div className="mt-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm leading-5 text-muted" role="status">Todavía no hay un anuncio en esta visita.</p>
        </div>
      )}
    </section>
  );
}
