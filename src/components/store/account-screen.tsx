"use client";

import { useState } from "react";
import type { CustomerOrderSummary } from "@/server/customer-orders";
import {
  AccountAuthLogin,
  AccountAuthNewPassword,
  AccountAuthRecover,
  AccountAuthRegister,
} from "@/components/store/account-auth-forms-section";
import { AccountHeroSection } from "@/components/store/account-hero-section";
import { AccountOrdersSection } from "@/components/store/account-orders-section";
import { AccountProfileSection } from "@/components/store/account-profile-section";
import type { AccountMode } from "@/components/store/account-screen-shared";

export function AccountScreen({
  nextPath,
  signedIn,
  displayName,
  email,
  phone,
  emailOrderUpdates,
  orders,
  bootError,
  initialMode = "login",
}: {
  nextPath: string;
  signedIn: boolean;
  displayName?: string;
  email?: string;
  phone?: string;
  emailOrderUpdates?: boolean;
  orders?: CustomerOrderSummary[];
  bootError?: string | null;
  initialMode?: AccountMode;
}) {
  const [mode, setMode] = useState<AccountMode>(initialMode);

  if (signedIn) {
    const firstName = (displayName ?? "").trim().split(/\s+/).filter(Boolean)[0] || "tu cuenta";
    return (
      <div className="space-y-3">
        <AccountHeroSection
          eyebrow="Tu cuenta"
          title={firstName}
          note="Perfil, avisos del pedido y tus compras en un solo lugar. Nadie cobra aquí."
        />
        <div className="grid gap-3 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <AccountProfileSection
            displayName={displayName ?? ""}
            email={email ?? ""}
            phone={phone ?? ""}
            emailOrderUpdates={emailOrderUpdates !== false}
          />
          <AccountOrdersSection orders={orders ?? []} />
        </div>
      </div>
    );
  }

  const authTitle =
    mode === "register" ? "Crear cuenta" : mode === "recovery" ? "Recuperar clave" : mode === "nueva-clave" ? "Nueva clave" : "Entrar";

  return (
    <div className="mx-auto max-w-lg space-y-3">
      <AccountHeroSection
        eyebrow="Cuenta"
        title={authTitle}
        note="Para pedir necesitas cuenta. Guarda el carrito y recibe avisos del pedido. No cobra."
      />
      <section className="elevate-1 rounded-[18px] border border-line bg-card px-4 py-4 sm:px-5">
        {bootError ? (
          <p role="alert" className="mb-3 text-sm font-semibold text-danger">
            {bootError}
          </p>
        ) : null}
        {mode === "login" ? (
          <AccountAuthLogin nextPath={nextPath} onRegister={() => setMode("register")} onRecover={() => setMode("recovery")} />
        ) : null}
        {mode === "register" ? <AccountAuthRegister nextPath={nextPath} onLogin={() => setMode("login")} /> : null}
        {mode === "recovery" ? <AccountAuthRecover onBack={() => setMode("login")} /> : null}
        {mode === "nueva-clave" ? <AccountAuthNewPassword /> : null}
      </section>
    </div>
  );
}