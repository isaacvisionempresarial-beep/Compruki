export type FollowupPrioritySource = "plantilla" | "openai";

export type FollowupSuggestion = {
  orderNumber: string;
  customerName: string;
  phone: string;
  reason: string;
};

export type FollowupPriority = {
  suggestions: FollowupSuggestion[];
  via: FollowupPrioritySource;
  costEstimateCop: number;
};