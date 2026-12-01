import Link from "next/link";
import type { StatusPageAction } from "@/components/status-page-types";

export function StatusPageActionControl({ action }: { action: StatusPageAction }) {
  const className = action.primary
    ? "inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark"
    : "inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold";

  if (action.href) {
    return (
      <Link href={action.href} title={action.title} className={className}>
        {action.label}
      </Link>
    );
  }

  return (
    <button type="button" title={action.title} className={className} onClick={action.onClick}>
      {action.label}
    </button>
  );
}
