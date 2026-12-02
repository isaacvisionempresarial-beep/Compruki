import type { ReactNode } from "react";

export function PendingApprovalsReadinessBanner({ message, children }: { message: string; children?: ReactNode }) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" role="status">
      <p className="text-[10px] font-bold tracking-[0.08em] text-coral uppercase">Falta</p>
      <p className="mt-0.5 text-sm font-medium text-coral">{message}</p>
      {children}
    </div>
  ); }