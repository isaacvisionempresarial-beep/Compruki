import Link from "next/link";
import type { CentralRouteResult } from "@/server/agent-central";

export function CentralRouterPanelResult({ route }: { route: CentralRouteResult }) {
  return (
    <div className="elevate-1 mt-3 space-y-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resultado</p>
      <p className="mt-0.5 text-sm">
        <span className="font-semibold">Pedido:</span> {route.intent}
      </p>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {route.via === "openai" ? "OpenAI" : "reglas"}
        {route.costEstimateCop > 0 ? ` · costo est. ${route.costEstimateCop} COP` : ""} · Agentes:{" "}
        {route.agents.join(", ")}
      </p>
      <ul className="space-y-1.5 text-sm text-muted">
        {route.summary.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      {route.pending.length > 0 ? (
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pendiente</p>
          <p className="mt-0.5 text-sm font-semibold">Aprobaciones pendientes</p>
          <ul className="mt-1 space-y-1 text-sm">
            {route.pending.map((item) => (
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
      ) : null}

      {route.suggestedLinks.length > 0 ? (
        <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          {route.suggestedLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </div>
  );
}