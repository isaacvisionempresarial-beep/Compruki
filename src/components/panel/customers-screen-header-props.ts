import type { BoardFilter } from "@/components/panel/customers-screen-shared";

export type CustomersBoardFilterCounts = {
  all: number;
  mine: number;
  overdue: number;
  today: number;
  high: number;
};

export type CustomersScreenHeaderProps = {
  filterCounts: CustomersBoardFilterCounts;
  boardFilter: BoardFilter;
  setBoardFilter: (value: BoardFilter) => void;
  canOpenInbox: boolean;
  tableReady: boolean;
  pipelineReady: boolean;
  crmProReady: boolean;
  flash: string | null;
  error: string | null;
  policyError: string | null;
};