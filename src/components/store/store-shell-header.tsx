"use client";

import { StoreShellHeaderActions } from "@/components/store/store-shell-header-actions";
import { StoreShellHeaderBrand } from "@/components/store/store-shell-header-brand";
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
        <StoreShellHeaderBrand identity={identity} />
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
