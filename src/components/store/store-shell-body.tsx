"use client";

import type { ReactNode } from "react";
import { StoreShellHeader } from "@/components/store/store-shell-header";
import { StoreShellNav } from "@/components/store/store-shell-nav";
import { cx } from "@/lib/cx";
import type { StoreIdentity } from "@/lib/store-identity";

export function StoreShellBody({
  children,
  identity,
  accountLabel,
  contactHref,
  productPage,
  showBenefits,
  shellWidth,
  ready,
  count,
  pathname,
  home,
  order,
  cart,
}: {
  children: ReactNode;
  identity: StoreIdentity | null;
  accountLabel: string | null;
  contactHref: string | null;
  productPage: boolean;
  showBenefits: boolean;
  shellWidth: string;
  ready: boolean;
  count: number;
  pathname: string;
  home: boolean;
  order: boolean;
  cart: boolean;
}) {
  return (
    <div className="store-surface min-h-dvh">
      <StoreShellHeader
        identity={identity}
        accountLabel={accountLabel}
        contactHref={contactHref}
        productPage={productPage}
        showBenefits={showBenefits}
        shellWidth={shellWidth}
        ready={ready}
        count={count}
      />
      <main
        key={pathname}
        id="contenido"
        tabIndex={-1}
        className={cx("store-page-enter mx-auto px-4 pt-4 pb-[5.25rem] outline-none", shellWidth)}
      >
        {children}
      </main>
      <StoreShellNav shellWidth={shellWidth} home={home} order={order} cart={cart} ready={ready} count={count} />
    </div>
  );
}
