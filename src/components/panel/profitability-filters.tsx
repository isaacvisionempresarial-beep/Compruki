"use client";

import { ProfitabilityFiltersBasis } from "@/components/panel/profitability-filters-basis";
import { ProfitabilityFiltersPeriod } from "@/components/panel/profitability-filters-period";
import { type Period } from "@/lib/demo-data";
import { type CloseBasis } from "@/lib/store-order";

export function ProfitabilityFilters({ basis, storePeriod, onBasisChange, onPeriodChange }: { basis: CloseBasis; storePeriod: Period; onBasisChange: (basis: CloseBasis) => void; onPeriodChange: (period: Period) => void }) {
  return (
    <div className="elevate-1 mt-3 grid items-stretch gap-4 rounded-[14px] border border-line bg-card px-3 py-3 sm:grid-cols-2 sm:gap-x-6">
      <ProfitabilityFiltersBasis basis={basis} onBasisChange={onBasisChange} />
      <ProfitabilityFiltersPeriod storePeriod={storePeriod} onPeriodChange={onPeriodChange} />
    </div>
  );
}
