import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

export function CartLayoutHeaders() {
  return (
    <>
      <div className="mb-2 hidden items-end justify-between gap-3 lg:grid lg:grid-cols-[minmax(15rem,17.5rem)_minmax(0,1fr)]">
        <div className="px-0.5">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resumen</p>
          <p className="mt-0.5 text-base font-bold">Lo que llevas</p>
        </div>
        <div className="flex items-end justify-between gap-3 px-0.5">
          <div>
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
            <h2 className="mt-0.5 text-base font-bold">En este carrito</h2>
          </div>
          <BrandLogo className="h-10 max-w-[13.5rem] object-right" />
        </div>
      </div>

      <div className="mb-2 flex items-end justify-between gap-3 px-0.5 lg:hidden">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Carrito</p>
          <h2 className="mt-0.5 text-base font-bold">Resumen y productos</h2>
        </div>
        <BrandLogo className="h-9 max-w-[12rem] object-right" />
      </div>
    </>
  );
}