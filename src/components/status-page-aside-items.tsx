import type { StatusPageProps } from "@/components/status-page-types";

export function StatusPageAsideItems({ items }: { items: StatusPageProps["asideItems"] }) {
  return (
    <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.label}>
          <span className="font-semibold text-sm">{item.label}</span>
          <span className="mt-0.5 block text-xs leading-5 text-muted">{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
