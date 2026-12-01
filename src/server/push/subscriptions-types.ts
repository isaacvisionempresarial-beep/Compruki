export type PushSubscriptionRecord = {
  id: string;
  tenantId: string;
  userId: string;
  endpoint: string;
  p256dh: string;
  auth: string;
};

export type BrowserPushSubscription = {
  endpoint: string;
  keys?: { p256dh?: string; auth?: string };
};