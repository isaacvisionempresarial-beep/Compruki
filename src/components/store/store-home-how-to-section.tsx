import Link from "next/link";
import { HOW_STEPS } from "@/components/store/store-home-shared";

export function StoreHomeHowToSection() {
  return (
    <aside
      className="elevate-1 overflow-hidden rounded-[18px] border border-line bg-card lg:sticky lg:top-20"
      aria-labelledby="como-pedir"
    >
      <div className="border-b border-line bg-gradient-to-br from-accent-tint via-card to-card px-3.5 py-3">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">En 3 pasos</p>
        <h2 id="como-pedir" className="mt-0.5 text-sm font-bold">
          Pedir es simple
        </h2>
        <p className="mt-1 text-[11px] leading-4 text-muted">Sin cobro en la tienda. El envío se acuerda aparte.</p>
      </div>
      <ol className="space-y-0 divide-y divide-line px-3.5 py-1">
        {HOW_STEPS.map((item) => (
          <li key={item.step} className="flex gap-2.5 py-2.5">
            <span className="store-display grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-accent-tint text-xs font-extrabold text-accent-strong">
              {item.step}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-ink">{item.title}</span>
              <span className="mt-0.5 block text-[11px] leading-4 text-muted">{item.text}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="border-t border-line px-3.5 py-2.5">
        <Link
          href="/tienda/condiciones"
          title="Leerlas no registra pedido ni cobra."
          className="text-xs font-semibold text-accent-strong hover:underline"
        >
          Condiciones de la compra
        </Link>
      </div>
    </aside>
  );
}