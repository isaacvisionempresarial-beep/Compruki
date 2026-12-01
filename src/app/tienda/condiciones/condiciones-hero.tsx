import { conditionsHeroCopy } from "@/app/tienda/condiciones/condiciones-content";

export function ConditionsHero() {
  return (
    <section
      className="store-hero store-rise relative overflow-hidden rounded-[18px] border border-line px-4 py-4 sm:px-5"
      style={{ animationDelay: "40ms" }}
    >
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Pedido</p>
      <h1 className="store-display mt-2 text-[1.75rem] leading-tight font-extrabold tracking-[-0.03em]">
        Condiciones de la compra
      </h1>
      <p className="mt-1 max-w-xl text-sm leading-5 text-muted">{conditionsHeroCopy}</p>
    </section>
  );
}
