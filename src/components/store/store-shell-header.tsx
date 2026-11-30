"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Icon } from "@/components/icons";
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
          {productPage ? (
            <nav className="hidden items-center gap-3 text-sm font-semibold md:flex" aria-label="En esta ficha">
              <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ficha</span>
              {showBenefits ? (
                <a href="#lo-especial" title="Ir ahí no cambia el precio publicado ni crea un pedido." className="text-muted hover:text-accent-strong">
                  Beneficios
                </a>
              ) : null}
              <a href="#detalles" title="Ir ahí no cambia el precio publicado ni crea un pedido." className="text-muted hover:text-accent-strong">
                Detalles
              </a>
              <a href="#preguntas" title="Ir ahí no cambia el precio publicado ni crea un pedido." className="text-muted hover:text-accent-strong">
                Preguntas
              </a>
            </nav>
          ) : null}
          <Link
            href="/tienda/cuenta"
            target="_self"
            title={accountLabel ? `Sesión de ${accountLabel}. Ver cuenta. No cobra.` : "Entrar o ver tu cuenta. No cobra."}
            aria-label={accountLabel ? `Cuenta, ${accountLabel}` : "Cuenta"}
            className="inline-flex h-10 max-w-[9.5rem] items-center gap-1.5 rounded-[12px] border border-line bg-canvas/90 px-3 text-sm font-semibold transition-colors hover:border-accent/40 hover:bg-card sm:max-w-[12rem]"
          >
            {accountLabel ? (
              <>
                <span className="hidden text-[10px] font-bold tracking-[0.06em] text-accent-strong uppercase sm:inline">
                  Sesión
                </span>
                <span className="truncate">{accountLabel}</span>
              </>
            ) : (
              "Cuenta"
            )}
          </Link>
          <Link
            href="/tienda/carrito"
            target="_self"
            title="Abrir el carrito no cobra ni registra un pedido."
            aria-label={ready ? (count === 1 ? "Carrito, 1 producto" : `Carrito, ${count} productos`) : "Carrito"}
            className="inline-flex h-10 items-center gap-2 rounded-[12px] border border-line bg-canvas/90 px-3 text-sm font-semibold transition-colors hover:border-accent/40 hover:bg-card"
          >
            <Icon name="bag" className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline" aria-hidden="true">
              Carrito
            </span>
            <span
              className={cx(
                "min-w-5 rounded-[8px] bg-primary px-1.5 text-center text-xs text-on-dark tabular-nums",
                ready && count > 0 ? "store-cart-badge-live" : "",
              )}
              aria-live="polite"
            >
              {ready ? count : 0}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
