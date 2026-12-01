export type BotSettings = {
  handoffEscalateMinutes: number;
  handoffRetryMinutes: number;
};

export type BotConversationState = {
  phone: string;
  contactName: string;
  botHandoffStartedAt: string | null;
};

export type HandoffInProgressInput = {
  tenantId: string;
  conversationId: string;
  body: string;
  state: BotConversationState;
  settings: BotSettings;
};
