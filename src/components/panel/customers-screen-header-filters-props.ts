import type { BoardFilter } from "@/components/panel/customers-screen-shared";
import type { CustomersBoardFilterCounts } from "@/components/panel/customers-screen-header-props";

export type CustomersScreenHeaderFiltersProps = {
  filterCounts: CustomersBoardFilterCounts;
  boardFilter: BoardFilter;
  setBoardFilter: (value: BoardFilter) => void;
};