import type { StatusPageProps } from "@/components/status-page-types";

type Props = { title: string; items: StatusPageProps["asideItems"] };

export function StatusPageAside({ title, items }: Props) {
  return (
    <section className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="status-guia">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Guía</p>
      <h2 id="status-guia" className="mt-0.5 text-sm font-semibold">{title}</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.label}>
            <span className="font-semibold text-sm">{item.label}</span>
            <span className="mt-0.5 block text-xs leading-5 text-muted">{item.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
