import { OrderEditorAgentPanelsBody } from "@/components/panel/order-editor-agent-panels-body"; import type { OrderEditorAgentPanelsProps } from "@/components/panel/order-editor-agent-panels-props";

export function OrderEditorAgentPanels(props: OrderEditorAgentPanelsProps) {
  return <OrderEditorAgentPanelsBody {...props} />;
}