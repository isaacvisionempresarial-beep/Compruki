import type { ReactNode } from "react";
import type { CustomerAuthState } from "@/server/customer-auth-actions";

export const initial: CustomerAuthState = { error: null, message: null };

export const fieldClass =
  "mt-1 h-10 w-full rounded-[10px] border border-line bg-canvas px-3 text-sm focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

export type AccountMode = "login" | "register" | "recovery" | "nueva-clave";

export function AccountField({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-semibold" htmlFor={htmlFor}>
      {label}
      {children}
      {hint ? <span className="mt-1 block text-xs font-normal text-muted">{hint}</span> : null}
    </label>
  );
}