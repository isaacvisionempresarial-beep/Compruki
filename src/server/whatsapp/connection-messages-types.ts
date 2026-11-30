export type RecentWaMessage = {
  id: string;
  waMessageId: string;
  direction: "inbound" | "outbound";
  phone: string;
  contactName: string;
  body: string;
  messageType: string;
  deliveryStatus: string;
  createdBy: string;
  createdAt: string;
};