"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { StoreShellHeaderActions } from "@/components/store/store-shell-header-actions";
import { cx } from "@/lib/cx";
import type { StoreIdentity } from "@/lib/store-identity";

export function StoreShellHeader({
  identity,
  accountLabel,
  contactHref,
  productPage,
  showBenefits,
  shellWidth,
  ready,
  count,
}: {
  identity?: StoreIdentity | null;
  accountLabel?: string | null;
  contactHref: string | null;
  productPage: boolean;
  showBenefits: boolean;
  shellWidth: string;
  ready: boolean;
  count: number;
}) {
  return (
    <header className="store-chrome-in sticky top-0 z-20 border-b border-line/80 bg-card/80 backdrop-blur-md">
      <div className={cx("mx-auto flex h-14 items-center justify-between gap-3 px-4", shellWidth)}>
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
        <StoreShellHeaderActions
          contactHref={contactHref}
          productPage={productPage}
          showBenefits={showBenefits}
          accountLabel={accountLabel}
          ready={ready}
          count={count}
        />
      </div>
    </header>
  );
}