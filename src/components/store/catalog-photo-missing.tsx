import { cx } from "@/lib/cx";

export function CatalogPhotoMissing({ frameClassName, note, title }: { frameClassName?: string; note?: string; title?: string }) {
  return (
    <div className={cx("grid place-items-center bg-subtle px-2 text-center", frameClassName)}>
      <span title={title}>
        <span className="block text-xs font-semibold text-muted">Sin foto</span>
        {note ? <span className="mt-1 block text-[11px] leading-4 text-muted">{note}</span> : null}
      </span>
    </div>
  );
}
