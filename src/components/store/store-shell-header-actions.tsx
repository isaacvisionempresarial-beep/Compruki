"use client";

import { StoreShellHeaderAccountCart } from "@/components/store/store-shell-header-account-cart";
import { StoreShellHeaderProductNav } from "@/components/store/store-shell-header-product-nav";

export function StoreShellHeaderActions({
  contactHref,
  productPage,
  showBenefits,
  accountLabel,
  ready,
  count,
}: {
  contactHref: string | null;
  productPage: boolean;
  showBenefits: boolean;
  accountLabel?: string | null;
  ready: boolean;
  count: number;
}) {
  return (
    <div className="flex items-center gap-2">
      {contactHref ? (
        <a
          href={contactHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Abre WhatsApp a mano. Compruki no envía."
          className="hidden h-10 items-center rounded-[12px] border border-line bg-canvas/90 px-3 text-sm font-semibold transition-colors hover:border-accent/40 hover:bg-card sm:inline-flex"
        >
          WhatsApp
        </a>
      ) : null}
      {productPage ? <StoreShellHeaderProductNav showBenefits={showBenefits} /> : null}
      <StoreShellHeaderAccountCart accountLabel={accountLabel} ready={ready} count={count} />
    </div>
  );
}
