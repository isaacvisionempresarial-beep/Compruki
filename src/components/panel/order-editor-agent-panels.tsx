import { OrderCrmPanel } from "@/components/panel/order-crm-panel";
import { OrderMessageDraftPanel } from "@/components/panel/order-message-draft-panel";
import { OrderPreparePanel } from "@/components/panel/order-prepare-panel";
import { OrderReadingPanel } from "@/components/panel/order-reading-panel";
import { OrderSupportDraftPanel } from "@/components/panel/order-support-draft-panel";
import type { OrderEditorAgentPanelsProps } from "@/components/panel/order-editor-agent-panels-props";

export function OrderEditorAgentPanels({
  order,
  orderReading,
  orderReadingEnabled,
  orderReadingError,
  orderPrepare,
  orderPrepareEnabled,
  orderPrepareError,
  customerDraft,
  customerDraftEnabled,
  customerDraftError,
  supportDraft,
  supportDraftEnabled,
  supportDraftError,
  followupFlash,
  followupError,
}: OrderEditorAgentPanelsProps) {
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
      <OrderMessageDraftPanel
        orderNumber={order.number}
        phone={order.phone}
        draft={customerDraft}
        enabled={customerDraftEnabled}
        policyError={customerDraftError}
      />
      <OrderSupportDraftPanel
        orderNumber={order.number}
        phone={order.phone}
        draft={supportDraft}
        enabled={supportDraftEnabled}
        policyError={supportDraftError}
      />
      <OrderCrmPanel
        orderNumber={order.number}
        customerName={order.customerName}
        phone={order.phone}
        flash={followupFlash}
        error={followupError}
      />
    </>
  );
}
