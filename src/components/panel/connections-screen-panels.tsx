import { ConnectionsScreenPanelsBody } from "@/components/panel/connections-screen-panels-body";
import type { ConnectionsScreenPanelsProps } from "@/components/panel/connections-screen-panels-props";

export type { ConnectionsScreenPanelsProps } from "@/components/panel/connections-screen-panels-props";

export function ConnectionsScreenPanels(props: ConnectionsScreenPanelsProps) {
  return <ConnectionsScreenPanelsBody {...props} />;
}