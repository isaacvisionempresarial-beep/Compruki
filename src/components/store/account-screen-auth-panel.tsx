"use client";
import { AccountAuthLogin, AccountAuthNewPassword, AccountAuthRecover, AccountAuthRegister } from "@/components/store/account-auth-forms-section";
import type { AccountMode } from "@/components/store/account-screen-shared";
export function AccountScreenAuthPanel({ nextPath, mode, setMode, bootError }: { nextPath: string; mode: AccountMode; setMode: (mode: AccountMode) => void; bootError?: string | null }) {
  return (
    <section className="elevate-1 rounded-[18px] border border-line bg-card px-4 py-4 sm:px-5">
      {bootError ? <p role="alert" className="mb-3 text-sm font-semibold text-danger">{bootError}</p> : null}
      {mode === "login" ? <AccountAuthLogin nextPath={nextPath} onRegister={() => setMode("register")} onRecover={() => setMode("recovery")} /> : null}
      {mode === "register" ? <AccountAuthRegister nextPath={nextPath} onLogin={() => setMode("login")} /> : null}
      {mode === "recovery" ? <AccountAuthRecover onBack={() => setMode("login")} /> : null}
      {mode === "nueva-clave" ? <AccountAuthNewPassword /> : null}
    </section>
  );
}
