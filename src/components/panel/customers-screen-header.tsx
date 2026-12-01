"use client";

import type { BoardFilter } from "@/components/panel/customers-screen-shared";
import { CustomersScreenHeaderFilters } from "@/components/panel/customers-screen-header-filters";
import { CustomersScreenHeaderStatus } from "@/components/panel/customers-screen-header-status";
import { CustomersScreenHeaderTitle } from "@/components/panel/customers-screen-header-title";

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
}: {
  filterCounts: {
    all: number;
    mine: number;
    overdue: number;
    today: number;
    high: number;
  };
  boardFilter: BoardFilter;
  setBoardFilter: (value: BoardFilter) => void;
  canOpenInbox: boolean;
  tableReady: boolean;
  pipelineReady: boolean;
  crmProReady: boolean;
  flash: string | null;
  error: string | null;
  policyError: string | null;
}) {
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