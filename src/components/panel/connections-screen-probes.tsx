import { ConnectionsAdvertisementPanel } from "@/components/panel/connections-advertisement-panel";
import { ConnectionsProbePanel } from "@/components/panel/connections-probe-panel";
import { ConnectionsSyncLinkPanel } from "@/components/panel/connections-sync-link-panel";
import type { DropiAdvertisement, DropiProbe } from "@/server/dropi-read";

export function ConnectionsScreenProbes({
  advertisement,
  inspect,
  inspecting,
  probe,
  action,
  pending,
}: {
  advertisement: DropiAdvertisement | null;
  inspect: (payload: FormData) => void;
  inspecting: boolean;
  probe: DropiProbe | null;
  action: (payload: FormData) => void;
  pending: boolean;
}) {
  return (
    <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
      <ConnectionsAdvertisementPanel advertisement={advertisement} inspect={inspect} inspecting={inspecting} />
      <ConnectionsProbePanel probe={probe} action={action} pending={pending} />
      <ConnectionsSyncLinkPanel />
    </div>
  );
}
