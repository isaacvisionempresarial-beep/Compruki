import type { ReactNode } from "react";

export function DashboardStorePanelControlsCell({ title, hint, children }: { title: string; hint: string; children: ReactNode }) {
  return <div className="min-w-0"><div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2"><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{title}</p><p className="text-[11px] leading-4 text-muted">{hint}</p></div>{children}</div>;
}
