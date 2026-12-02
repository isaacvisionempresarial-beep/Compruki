import Link from "next/link";
import { StoreHomeHowToHeader } from "@/components/store/store-home-how-to-header";
import { StoreHomeHowToSteps } from "@/components/store/store-home-how-to-steps";

export function StoreHomeHowToSection() {
  return (
    <aside aria-labelledby="como-pedir" className="elevate-1 overflow-hidden rounded-[18px] border border-line bg-card lg:sticky lg:top-20">
      <StoreHomeHowToHeader />
      <StoreHomeHowToSteps />
      <div className="border-t border-line px-3.5 py-2.5"><Link href="/tienda/condiciones" title="Leerlas no registra pedido ni cobra." className="text-xs font-semibold text-accent-strong hover:underline">Condiciones de la compra</Link></div>
    </aside>
  );
}
