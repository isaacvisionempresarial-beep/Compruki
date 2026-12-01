"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

export function LoginStoreCtaPanel() {
  return (
    <>
      <Link
        href="/tienda"
        target="_self"
        className="login-store-cta group mt-4 block overflow-hidden rounded-[18px] border border-line/80 bg-card/90 shadow-[0_14px_32px_-28px_rgb(23_26_40/0.4)] transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-[0_18px_36px_-26px_rgb(37_199_165/0.45)]"
        title="Abrir la tienda pública"
      >
        <span className="flex items-center gap-3 bg-[linear-gradient(120deg,#222638_0%,#2c334c_55%,#1f6f5c_140%)] px-4 py-3.5">
          <BrandLogo onDark className="h-8 max-w-[10.5rem]" />
          <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-primary-dark transition-transform group-hover:translate-x-0.5">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
        <span className="block px-4 py-3">
          <span className="block text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">
            Tienda online
          </span>
          <span className="store-display mt-0.5 block text-[1.08rem] leading-tight font-extrabold tracking-[-0.02em] text-ink">
            Entrar a la tienda
          </span>
          <span className="mt-0.5 block text-xs leading-4 text-muted">
            Catálogo y compras para tus clientes. Sin entrar al panel.
          </span>
        </span>
      </Link>

      <p className="mt-4 text-center text-xs leading-5 text-muted">
        El panel es para tu equipo. La tienda es para tus compradores.
      </p>
    </>
  );
}