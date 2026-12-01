import Link from "next/link";
import type { CentralRouteResult } from "@/server/agent-central";

export function CentralRouterPanelResultPending({ pending }: { pending: CentralRouteResult["pending"] }) {
  if (pending.length === 0) return null;
  return (
    <div>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pendiente</p>
      <p className="mt-0.5 text-sm font-semibold">Aprobaciones pendientes</p>
      <ul className="mt-1 space-y-1 text-sm">
        {pending.map((item) => (
          <li key={item.id}>
            {item.href ? (
              <Link href={item.href} className="font-semibold text-accent-strong">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold">{item.label}</span>
            )}
            <span className="text-muted"> · {item.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}