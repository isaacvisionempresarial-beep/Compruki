import type { ReactNode } from "react";
import { formatAnswersForDisplay } from "@/lib/product-answers";
import type { ProductLifecycleState } from "@/server/catalog-actions";

export const lifecycleInitial: ProductLifecycleState = { error: null, message: null };

export const inputClass =
  "h-8 w-full rounded-[8px] border border-line bg-canvas px-2 text-[12px] text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";

export function AnswersBuyerPreview({ answers }: { answers: string }) {
  const display = formatAnswersForDisplay(answers);
  if (!display.prose && display.pairs.length === 0) return null;

  return (
    <div className="mt-1.5 rounded-[8px] border border-line bg-canvas px-2 py-1.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista comprador</p>
      {display.prose ? (
        <p className="mt-1 text-[11px] leading-snug whitespace-pre-line text-ink">{display.prose}</p>
      ) : null}
      {display.pairs.length > 0 ? (
        <ul className="mt-1 divide-y divide-line overflow-hidden rounded-[6px] border border-line bg-card">
          {display.pairs.map((pair) => (
            <li key={`${pair.question}-${pair.answer}`} className="px-2 py-1">
              <p className="text-[11px] font-bold text-ink">{pair.question}</p>
              <p className="text-[11px] leading-snug text-muted">{pair.answer}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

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

export function MoneyField({
  label,
  name,
  value,
  onValue,
  readOnly = false,
  title,
}: {
  label: string;
  name: string;
  value: string;
  onValue: (value: string) => void;
  readOnly?: boolean;
  title: string;
}) {
  return (
    <Field label={label} htmlFor={name}>
      <input
        id={name}
        name={name}
        title={title}
        inputMode="numeric"
        required
        readOnly={readOnly}
        value={value}
        onChange={(event) => onValue(event.target.value)}
        className={readOnly ? `${inputClass} bg-subtle` : inputClass}
      />
    </Field>
  );
}
