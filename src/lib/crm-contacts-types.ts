import type { OrderStatus } from "@/lib/demo-data";
import type { FollowupStageId } from "@/lib/crm-pipeline";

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

export type PhoneFollowupChip = {
  id: string;
  note: string;
  stage: FollowupStageId;
  stageLabel: string;
  dueAt: string | null;
  dueLabel: string;
  priority: "low" | "normal" | "high";
  assignedTo: string;
  orderNumber: string;
  overdue: boolean;
  dueToday: boolean;
  high: boolean;
  openCount: number;
};

export type FollowupChipSource = {
  id: string;
  phone: string;
  note: string;
  stage: string;
  dueAt: string | null;
  priority: string;
  assignedTo?: string;
  orderNumber?: string;
  status: string;
  createdAt: string;
};