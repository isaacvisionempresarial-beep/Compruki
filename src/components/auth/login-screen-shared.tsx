import type { ReactNode } from "react";
import type { SignInState } from "@/server/auth";

export const initialState: SignInState = { error: null };

export type LoginMode = "login" | "recovery" | "nueva-clave";

export function LoginField({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}

export const inputClass =
  "h-11 w-full rounded-[12px] border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-muted transition-[border-color,box-shadow] focus:border-accent focus:bg-card focus:shadow-[0_0_0_3px_rgba(37,199,165,0.14)] focus:outline-none";