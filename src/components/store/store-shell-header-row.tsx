"use client";
import { StoreShellHeaderActions } from "@/components/store/store-shell-header-actions";
import { StoreShellHeaderBrand } from "@/components/store/store-shell-header-brand";
import { cx } from "@/lib/cx";
import type { StoreShellHeaderProps } from "@/components/store/store-shell-header-props";
export function StoreShellHeaderRow({ identity, accountLabel, contactHref, productPage, showBenefits, shellWidth, ready, count }: StoreShellHeaderProps) {
  return (
    <div className={cx("mx-auto flex h-14 items-center justify-between gap-3 px-4", shellWidth)}>
      <StoreShellHeaderBrand identity={identity} />
      <StoreShellHeaderActions contactHref={contactHref} productPage={productPage} showBenefits={showBenefits} accountLabel={accountLabel} ready={ready} count={count} />
    </div>
  );
}
