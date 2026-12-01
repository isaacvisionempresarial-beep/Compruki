import type { PhoneOrderChip } from "@/lib/crm-contacts";

export type InboxCrmStripEmptyProps = {
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
};