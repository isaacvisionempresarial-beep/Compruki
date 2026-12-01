"use client";

import { CustomersScreenHeaderFilters } from "@/components/panel/customers-screen-header-filters";
import { CustomersScreenHeaderStatus } from "@/components/panel/customers-screen-header-status";
import { CustomersScreenHeaderTitle } from "@/components/panel/customers-screen-header-title";
import type { CustomersScreenHeaderProps } from "@/components/panel/customers-screen-header-props";

export function CustomersScreenHeader({
  filterCounts,
  boardFilter,
  setBoardFilter,
  canOpenInbox,
  tableReady,
  pipelineReady,
  crmProReady,
  flash,
  error,
  policyError,
}: CustomersScreenHeaderProps) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <CustomersScreenHeaderTitle openCount={filterCounts.all} canOpenInbox={canOpenInbox} />
        <CustomersScreenHeaderFilters
          filterCounts={filterCounts}
          boardFilter={boardFilter}
          setBoardFilter={setBoardFilter}
        />
      </div>
      <CustomersScreenHeaderStatus
        tableReady={tableReady}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        flash={flash}
        error={error}
        policyError={policyError}
      />
    </>
  );
}