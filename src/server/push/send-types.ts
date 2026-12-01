export type PanelPushKind = "whatsapp_inbound" | "order_new" | "order_incidencia";

export type PanelPushPayload = {
  title: string;
  body: string;
  url: string;
  tag?: string;
  kind: PanelPushKind;
};