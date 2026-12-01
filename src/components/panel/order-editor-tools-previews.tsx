import { needsCustomerReason, type StoreOrder } from "@/lib/store-order";
import { OrderEditorToolsPreviewItem, type ListedAction } from "@/components/panel/order-editor-tools-preview-item";

export function OrderEditorToolsPreviews({ order, actions }: { order: StoreOrder; actions: ListedAction[] }) {
  const simple = actions.filter((item) => !needsCustomerReason(item.id));
  if (simple.length === 0) return null;
  return (
    <details className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <summary className="cursor-pointer">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span><span className="mt-0.5 block text-sm font-semibold text-muted">Si más adelante… mensaje al cliente</span>
      </summary>
      {simple.map((item) => <OrderEditorToolsPreviewItem key={`aviso-${item.id}`} order={order} item={item} />)}
    </details>
  );
}
