import Link from "next/link";

export function DashboardEntradasPanelCard({ href, label, count, title, hint }: { href: string; label: string; count: number; title: string; hint: string }) {
  return (
    <li><Link href={href} className="elevate-1 block rounded-[12px] border border-line bg-card px-3 py-2.5 hover:bg-canvas">
      <span className="flex items-baseline justify-between gap-2"><span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{label}</span><span className="text-sm font-extrabold tabular-nums">{count}</span></span>
      <span className="mt-1 block text-sm font-bold">{title}</span><span className="mt-0.5 block text-[11px] leading-4 text-muted">{hint}</span>
    </Link></li>
  );
}
