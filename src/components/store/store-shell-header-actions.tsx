"use client";
import { StoreShellHeaderAccountCart } from "@/components/store/store-shell-header-account-cart";
import { StoreShellHeaderContact } from "@/components/store/store-shell-header-contact";
import { StoreShellHeaderProductNav } from "@/components/store/store-shell-header-product-nav";
export function StoreShellHeaderActions({ contactHref, productPage, showBenefits, accountLabel, ready, count }: {
  contactHref: string | null; productPage: boolean; showBenefits: boolean; accountLabel?: string | null; ready: boolean; count: number; }) {
  return (
    <div className="flex items-center gap-2">
      <StoreShellHeaderContact contactHref={contactHref} />
      {productPage ? <StoreShellHeaderProductNav showBenefits={showBenefits} /> : null}
      <StoreShellHeaderAccountCart accountLabel={accountLabel} ready={ready} count={count} />
    </div>
  );
}
