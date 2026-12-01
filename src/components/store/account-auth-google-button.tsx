"use client";

import { customerGoogleSignInAction } from "@/server/customer-auth-actions";
import { GoogleGMark } from "@/components/store/account-auth-google-mark";

export function GoogleSignInButton({ nextPath }: { nextPath: string }) {
  return (
    <form action={customerGoogleSignInAction}>
      <input type="hidden" name="next" value={nextPath} />
      <button
        type="submit"
        title="Abre Google para entrar. No cobra."
        className="inline-flex h-11 w-full items-center gap-3 rounded-full bg-[#4285F4] px-2 pr-4 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] transition-[filter,transform] hover:brightness-105 active:translate-y-px"
      >
        <GoogleGMark />
        <span className="flex-1 text-center pr-7">Continuar con Google</span>
      </button>
    </form>
  );
}