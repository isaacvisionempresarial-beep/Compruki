import type { PhoneOrderChip } from "@/lib/crm-contacts";

export type InboxCrmStripOrderLinksProps = {
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
  trailing?: boolean;
};