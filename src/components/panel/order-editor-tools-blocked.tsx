import { OrderEditorToolsBlockedNotices } from "@/components/panel/order-editor-tools-blocked-notices";
import { OrderEditorToolsBlockedTools } from "@/components/panel/order-editor-tools-blocked-tools";
import { prepareDropiError } from "@/lib/store-order";
import type { OrderEditorToolsBlockedProps } from "@/components/panel/order-editor-tools-blocked-props";

export function OrderEditorToolsBlocked({ order, confirmBlocked, resolveBlocked }: OrderEditorToolsBlockedProps) {
  if (!confirmBlocked && !prepareDropiError(order) && !resolveBlocked) return null;

  return (
    <details className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <summary className="cursor-pointer">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Bloqueo</span>
        <span className="mt-0.5 block text-sm font-semibold text-muted">Herramientas bloqueadas y mensaje al cliente</span>
      </summary>
      <OrderEditorToolsBlockedTools order={order} confirmBlocked={confirmBlocked} resolveBlocked={resolveBlocked} />
      <OrderEditorToolsBlockedNotices
        order={order}
        confirmBlocked={confirmBlocked}
        resolveBlocked={resolveBlocked}
      />
    </details>
  );
}