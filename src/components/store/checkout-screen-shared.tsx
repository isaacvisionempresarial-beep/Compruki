import type { ReactNode } from "react";
import type { CartLine } from "@/components/store/cart-state";
import type { PublicProduct } from "@/server/catalog-store";
import { listColombiaDepartments } from "@/lib/colombia-places";

export type CheckoutPayableRow = {
  line: CartLine;
  product: PublicProduct | null;
};

export const colombiaDepartments = listColombiaDepartments();

export function Field({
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
    <div className="min-w-0">
      <label htmlFor={htmlFor} className="mb-1 block text-xs font-semibold">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1 text-[11px] leading-4 text-muted">{hint}</p> : null}
    </div>
  );
}

export const inputClass =
  "h-9 w-full rounded-[10px] border border-line bg-canvas px-2.5 text-sm focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

export const inputCompactClass =
  "h-8 w-full rounded-[8px] border border-line bg-canvas px-2 text-sm tabular-nums focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

export const selectCompactClass = `${inputCompactClass} disabled:cursor-not-allowed disabled:opacity-55`;