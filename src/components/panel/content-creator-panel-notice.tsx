import type { ReactNode } from "react";

export function ContentCreatorPanelNotice({ alert, children }: { alert?: boolean; children: ReactNode }) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" role={alert ? "alert" : undefined}>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className={alert ? "mt-0.5 text-sm font-medium text-danger" : "mt-0.5 text-sm text-muted"}>{children}</p>
    </div>
  );
}
