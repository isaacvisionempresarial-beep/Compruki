"use client";
import { AccountAuthRegisterFormBox } from "@/components/store/account-auth-register-form-box";
import { GoogleSignInButton } from "@/components/store/account-auth-google-button";
export function AccountAuthRegister({ nextPath, onLogin }: { nextPath: string; onLogin: () => void }) {
  return (
    <div className="mt-4 grid gap-3">
      <GoogleSignInButton nextPath={nextPath} />
      <AccountAuthRegisterFormBox nextPath={nextPath} />
      <button type="button" className="text-sm font-semibold text-accent-strong underline-offset-2 hover:underline" onClick={onLogin}>Ya tengo cuenta</button>
    </div>
  );
}
