import { cx } from "@/lib/cx";
import { Mark } from "@/components/brand/wordmark-mark";
export { Mark } from "@/components/brand/wordmark-mark";
export function Wordmark({ onDark = false, badge = false, className }: { onDark?: boolean; badge?: boolean; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2", onDark ? "text-on-dark" : "text-ink", className)}>
      <Mark className="h-7 w-7 shrink-0" onDark={onDark} />
      <span className="text-sm font-extrabold tracking-tight">COMPRUKI</span>
      {badge ? <span className="rounded-[8px] bg-accent px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide text-primary-dark">V1.2</span> : null}
    </span>
  );
}
