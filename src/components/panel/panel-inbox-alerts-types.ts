export type PanelInboxPulseLatest = {
  id: string;
  name: string;
  preview: string;
  at: string; };

export type PanelInboxPulse = {
  unread: number;
  latest: PanelInboxPulseLatest | null;
};
