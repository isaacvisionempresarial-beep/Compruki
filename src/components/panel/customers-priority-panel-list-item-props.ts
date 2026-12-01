import type { BoardFilter } from "@/components/panel/customers-screen-shared";

export type CustomersPriorityPanelSuggestion = {
  orderNumber: string;
  reason: string;
  customerName: string;
  phone: string;
};

export type CustomersPriorityPanelListItemProps = {
  item: CustomersPriorityPanelSuggestion;
  tableReady: boolean;
  boardFilter: BoardFilter;
  canOpenInbox: boolean;
};