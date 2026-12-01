"use client";

import { PERIODS, type Period } from "@/lib/demo-data";
import { PeriodControlOption } from "@/components/panel/period-control-option";

export { CloseBasisControl } from "@/components/panel/close-basis-control";

export function PeriodControl({
  period,
  onChange,
  name,
  legend,
  wide = false,
}: {
  period: Period;
  onChange: (period: Period) => void;
  name: string;
  legend: string;
  wide?: boolean;
}) {
  return (
    <fieldset className={wide ? "w-full" : "w-full sm:w-auto"}>
      <legend className="sr-only">{legend}.</legend>
      <div className="elevate-1 grid h-10 w-full grid-cols-3 rounded-[10px] border border-line bg-card p-1">
        {PERIODS.map((item) => (
          <PeriodControlOption
            key={item.id}
            id={item.id}
            label={item.label}
            name={name}
            checked={period === item.id}
            onSelect={() => onChange(item.id)}
          />
        ))}
      </div>
    </fieldset>
  );
}
