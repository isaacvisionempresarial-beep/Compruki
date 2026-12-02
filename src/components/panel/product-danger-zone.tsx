"use client";

import { ProductDangerZoneBody } from "@/components/panel/product-danger-zone-body";
import type { ProductDangerZoneProps } from "@/components/panel/product-danger-zone-props";

export function ProductDangerZone(props: ProductDangerZoneProps) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="peligro-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuidado</p><h2 id="peligro-titulo" className="mt-0.5 text-sm font-semibold">Eliminar o desactivar</h2>
      <ProductDangerZoneBody {...props} />
    </section>
  );
}
