import type { ConnectionsScreenPanelsProps } from "@/components/panel/connections-screen-panels-props";

export function splitConnectionsScreenPanelsProps({
  advertisement,
  inspect,
  inspecting,
  probe,
  action,
  pending,
  ...stack
}: ConnectionsScreenPanelsProps) {
  return {
    stack,
    probes: { advertisement, inspect, inspecting, probe, action, pending },
  };
}