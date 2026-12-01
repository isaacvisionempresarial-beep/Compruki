"use client";

import type { Period } from "@/lib/demo-data";

const focus =
  "peer-focus-visible:outline peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#25C7A5]";

export function PeriodControlOption({
  id,
  label,
  name,
  checked,
  onSelect,
}: {
  id: Period;
  label: string;
  name: string;
  checked: boolean;
  onSelect: () => void;
}) {
  return (
    <label className="cursor-pointer">
      <input
        type="radio"
        name={name}
        value={id}
        checked={checked}
        onChange={onSelect}
        className="peer sr-only"
      />
      <span
        className={
          checked
            ? `flex min-h-8 items-center justify-center rounded-[8px] bg-primary px-2.5 text-sm font-semibold text-on-dark ${focus}`
            : `flex min-h-8 items-center justify-center rounded-[8px] px-2.5 text-sm font-semibold text-muted ${focus}`
        }
      >
        {label}
      </span>
    </label>
  );
}
