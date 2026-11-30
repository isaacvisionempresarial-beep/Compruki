import Link from "next/link";
import { syncSectionHref } from "@/lib/store-order";

export function ConnectionsSyncLinkPanel() {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2 lg:col-span-2" aria-labelledby="donde-anotar">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Número</p>
      <h2 id="donde-anotar" className="mt-0.5 text-sm font-semibold">
        Dónde se anota el número
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Dropi no está conectado. Los pedidos a crear a mano están en Sincronización; esta pantalla no los envía. No cobra. El total guardado no cambia.
      </p>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link
          href={syncSectionHref("sync-crear")}
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Abrir sincronización
        </Link>
      </nav>
    </section>
  );
}