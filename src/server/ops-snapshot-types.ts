export type OpsSnapshot = {
  inboxReady: boolean;
  unread: number;
  openChats: number;
  freeChats: number;
  myChats: number;
  awaitingReply: number;
  urgentWindow: number;
  needsTemplate: number;
  botQueue: number;
  openFollowups: number;
  overdueFollowups: number;
  todayFollowups: number;
  highFollowups: number;
  myFollowups: number;
};

export type NavInboxAttention = {
  badge: number;
  href: string;
};
