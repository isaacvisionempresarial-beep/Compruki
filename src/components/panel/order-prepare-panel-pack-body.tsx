import { OrderPreparePanelPackBodyBlockers } from "@/components/panel/order-prepare-panel-pack-body-blockers";
import { OrderPreparePanelPackBodyCopyStatus } from "@/components/panel/order-prepare-panel-pack-body-copy-status";
import { OrderPreparePanelPackBodyText, OrderPreparePanelPackBodyTools } from "@/components/panel/order-prepare-panel-pack-body-sections";
import type { OrderPreparePanelPackBodyProps } from "@/components/panel/order-prepare-panel-pack-body-props";

export function OrderPreparePanelPackBody({ pack, copied, onCopyHandoff }: OrderPreparePanelPackBodyProps) {
  return (
    <>
      <OrderPreparePanelPackBodyBlockers pack={pack} />
      <OrderPreparePanelPackBodyText pack={pack} />
      <OrderPreparePanelPackBodyTools copied={copied} onCopyHandoff={onCopyHandoff} />
      <OrderPreparePanelPackBodyCopyStatus copied={copied} />
    </>
  );
}
