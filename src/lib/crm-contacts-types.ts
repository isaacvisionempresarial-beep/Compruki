import type { OrderStatus } from "@/lib/demo-data";

export type CrmContact = {
  phone: string;
  customerName: string;
  city: string;
  orderCount: number;
  latestOrderNumber: string;
  latestStatus: OrderStatus;
  latestStatusLabel: string;
  latestAt: string;
  openFollowups: number;
};

export type PhoneOrderChip = {
  number: string;
  statusLabel: string;
  totalLabel: string;
};

export type { PhoneFollowupChip } from "@/lib/crm-contacts-types-chip";
export type { FollowupChipSource } from "@/lib/crm-contacts-types-source";
