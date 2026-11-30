"use client";

import type { ReactNode } from "react";
import { ownerOnlyOrderIntent } from "@/lib/store-order";
import type { UpdateOrderState } from "@/server/store-actions";

export const initialState: UpdateOrderState = { error: null, orderId: null };

export const buttonTone = {
  primary: "bg-primary text-on-dark hover:bg-primary-soft",
  quiet: "border border-line bg-card text-ink",
  danger: "border border-danger/30 bg-danger-tint text-danger",
} as const;

export function moneyStatusAction(id: string) {
  return ownerOnlyOrderIntent(id);
}

export const freightInput =
  "mt-1 h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

export function FormTools({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <nav aria-label="Herramientas" className={`flex flex-wrap items-center gap-2${className ? ` ${className}` : ""}`}>
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      {children}
    </nav>
  );
}

export function moneyInput(canEdit: boolean) {
  return canEdit ? freightInput : freightInput.replace(" bg-card ", " bg-subtle ");
}