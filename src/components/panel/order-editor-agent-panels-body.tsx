import { OrderPreparePanel } from "@/components/panel/order-prepare-panel";
import { OrderReadingPanel } from "@/components/panel/order-reading-panel";
import { OrderEditorAgentPanelsDrafts } from "@/components/panel/order-editor-agent-panels-drafts";
import type { OrderEditorAgentPanelsProps } from "@/components/panel/order-editor-agent-panels-props";

export function OrderEditorAgentPanelsBody(props: OrderEditorAgentPanelsProps) {
  const {
    order,
    orderReading,
    orderReadingEnabled,
    orderReadingError,
    orderPrepare,
    orderPrepareEnabled,
    orderPrepareError,
  } = props;
  return (
    <>
      <OrderReadingPanel
        orderNumber={order.number}
        reading={orderReading}
        enabled={orderReadingEnabled}
        policyError={orderReadingError}
      />
      <OrderPreparePanel
        orderNumber={order.number}
        pack={orderPrepare}
        enabled={orderPrepareEnabled}
        policyError={orderPrepareError}
      />
      <OrderEditorAgentPanelsDrafts {...props} />
    </>
  );
}
