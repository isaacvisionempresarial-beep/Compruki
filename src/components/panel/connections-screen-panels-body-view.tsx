import { ConnectionsScreenProbes } from "@/components/panel/connections-screen-probes";
import { ConnectionsScreenStack } from "@/components/panel/connections-screen-stack";
import { splitConnectionsScreenPanelsProps } from "@/components/panel/connections-screen-panels-body-derived";
import type { ConnectionsScreenPanelsProps } from "@/components/panel/connections-screen-panels-props";

export function ConnectionsScreenPanelsBodyView(props: ConnectionsScreenPanelsProps) {
  const { stack, probes } = splitConnectionsScreenPanelsProps(props);
  return (
    <>
      <ConnectionsScreenStack {...stack} />
      <ConnectionsScreenProbes {...probes} />
    </>
  );
}
