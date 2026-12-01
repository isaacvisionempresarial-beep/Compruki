export type InboxOpsPressure = {
  unread: number;
  openChats: number;
  freeChats: number;
  myChats: number;
  awaitingReply: number;
  urgentWindow: number;
  needsTemplate: number;
  /** Handoff bot en curso o escalado a CRM (sin humano). */
  botQueue: number;
};

export type InboxPressureFilter =
  | "mine"
  | "unassigned"
  | "unread"
  | "awaiting"
  | "urgent"
  | "template"
  | "bot";