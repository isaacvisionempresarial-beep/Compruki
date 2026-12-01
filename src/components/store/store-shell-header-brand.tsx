"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import type { StoreIdentity } from "@/lib/store-identity";

export function StoreShellHeaderBrand({ identity }: { identity?: StoreIdentity | null }) {
  return (
    <Link
      href="/tienda"
      target="_self"
      title="Ir al inicio no registra pedido ni cobra."
      className="min-w-0 rounded-[10px]"
      aria-label="COMPRUKÍ, inicio de la tienda"
    >
      <BrandLogo className="h-8 max-w-[10.5rem]" priority />
      {identity?.name ? (
        <span className="mt-0.5 block truncate text-[11px] font-semibold text-muted">{identity.name}</span>
      ) : null}
    </Link>
  );
}
