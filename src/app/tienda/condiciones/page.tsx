import type { Metadata } from "next";
import {
  conditionsDescription,
  conditionsHeroCopy,
  points,
} from "@/app/tienda/condiciones/condiciones-content";
import { ConditionsSummary } from "@/app/tienda/condiciones/condiciones-summary";

export const metadata: Metadata = {
  title: "Condiciones",
  description: conditionsDescription,
  robots: { index: false, follow: false },
  openGraph: {
    title: "Condiciones · COMPRUKI",
    description: conditionsDescription,
    url: "/tienda/condiciones",
  },
  twitter: {
    card: "summary_large_image",
    title: "Condiciones · COMPRUKI",
    description: conditionsDescription,
  },
};

export default function ConditionsPage() {
  return (
    <div>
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

      <ConditionsSummary />

      <section
        className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2"
        aria-labelledby="condiciones-lista"
      >
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Detalle</p>
        <h2 id="condiciones-lista" className="mt-0.5 text-sm font-semibold">
          Lo que aceptas
        </h2>
        <dl className="mt-2 space-y-2 text-sm leading-5">
          {points.map((point) => (
            <div key={point.label} className="grid gap-0.5 sm:grid-cols-[7rem_1fr] sm:gap-3">
              <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:pt-0.5">
                {point.label}
              </dt>
              <dd>{point.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
