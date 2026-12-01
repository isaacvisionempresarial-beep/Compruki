"use client";

import Link from "next/link";
import { LoginStoreCtaBanner } from "@/components/auth/login-form-store-cta-banner";

export function LoginStoreCtaPanel() {
  return (
    <>
      <Link
        href="/tienda" target="_self" title="Abrir la tienda pública"
        className="login-store-cta group mt-4 block overflow-hidden rounded-[18px] border border-line/80 bg-card/90 shadow-[0_14px_32px_-28px_rgb(23_26_40/0.4)] transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-[0_18px_36px_-26px_rgb(37_199_165/0.45)]"
      >
        <LoginStoreCtaBanner />
        <span className="block px-4 py-3">
          <span className="block text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Tienda online</span>
          <span className="store-display mt-0.5 block text-[1.08rem] leading-tight font-extrabold tracking-[-0.02em] text-ink">Entrar a la tienda</span>
          <span className="mt-0.5 block text-xs leading-4 text-muted">Catálogo y compras para tus clientes. Sin entrar al panel.</span>
        </span>
      </Link>

      <p className="mt-4 text-center text-xs leading-5 text-muted">El panel es para tu equipo. La tienda es para tus compradores.</p>
    </>
  );
}