import type { StatusPageProps } from "@/components/status-page-types";
import { StatusPageAsideItems } from "@/components/status-page-aside-items";

type Props = { title: string; items: StatusPageProps["asideItems"] };

export function StatusPageAside({ title, items }: Props) {
  return (
    <section className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="status-guia">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Guía</p>
      <h2 id="status-guia" className="mt-0.5 text-sm font-semibold">{title}</h2>
      <StatusPageAsideItems items={items} />
    </section>
  );
}
