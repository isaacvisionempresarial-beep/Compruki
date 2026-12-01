import type { ReactNode } from "react";

export function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={htmlFor} className="mb-0.5 block text-[11px] font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-0.5 text-[10px] leading-tight text-muted">{hint}</p> : null}
    </div>
  );
}
