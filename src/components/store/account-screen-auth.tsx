"use client";
import { AccountScreenAuthPanel } from "@/components/store/account-screen-auth-panel";
import { AccountHeroSection } from "@/components/store/account-hero-section";
import type { AccountMode } from "@/components/store/account-screen-shared";
export function AccountScreenAuth({ nextPath, mode, setMode, bootError }: { nextPath: string; mode: AccountMode; setMode: (mode: AccountMode) => void; bootError?: string | null }) {
  const authTitle = mode === "register" ? "Crear cuenta" : mode === "recovery" ? "Recuperar clave" : mode === "nueva-clave" ? "Nueva clave" : "Entrar";
  return (
    <div className="mx-auto max-w-lg space-y-3">
      <AccountHeroSection eyebrow="Cuenta" title={authTitle} note="Para pedir necesitas cuenta. Guarda el carrito y recibe avisos del pedido. No cobra." />
      <AccountScreenAuthPanel nextPath={nextPath} mode={mode} setMode={setMode} bootError={bootError} />
    </div>
  );
}
