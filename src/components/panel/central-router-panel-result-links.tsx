import Link from "next/link";
import type { CentralRouteResult } from "@/server/agent-central";

export function CentralRouterPanelResultLinks({ links }: { links: CentralRouteResult["suggestedLinks"] }) {
  if (links.length === 0) return null;
  return (
    <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
      {links.map((link) => (
        <Link key={link.href + link.label} href={link.href} className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">{link.label}</Link>
      ))}
    </nav>
  );
}
