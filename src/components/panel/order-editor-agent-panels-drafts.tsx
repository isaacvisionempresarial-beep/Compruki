import { OrderMessageDraftPanel } from "@/components/panel/order-message-draft-panel";
import { OrderSupportDraftPanel } from "@/components/panel/order-support-draft-panel";
import { OrderCrmPanel } from "@/components/panel/order-crm-panel";
import type { OrderEditorAgentPanelsProps } from "@/components/panel/order-editor-agent-panels-props";

export function OrderEditorAgentPanelsDrafts({
  order,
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
