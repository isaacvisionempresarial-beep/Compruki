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