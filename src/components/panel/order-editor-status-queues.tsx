import {
  confirmQueueNote,
  missingDepartmentNote,
  missingSizeNote,
  readyToConfirm,
} from "@/lib/store-order";
import { OrderEditorStatusQueuesDropi } from "@/components/panel/order-editor-status-queues-dropi";
import { OrderEditorStatusQueuesFlags } from "@/components/panel/order-editor-status-queues-flags";
import { OrderEditorStatusQueuesTail } from "@/components/panel/order-editor-status-queues-tail";
import type { OrderEditorStatusQueuesProps } from "@/components/panel/order-editor-status-queues-props";

export function OrderEditorStatusQueues({
  order,
  sizeGuides,
  canManageOrderMoney,
  actionError,
}: OrderEditorStatusQueuesProps) {
  const departmentNote = missingDepartmentNote(order);
  const sizeNote = missingSizeNote(order, sizeGuides);

  return (
    <>
      {readyToConfirm(order, sizeGuides) ? (
        <p className="mt-2 text-xs leading-5 text-warning">{confirmQueueNote(order, sizeGuides)}</p>
      ) : departmentNote ? (
        <p className="mt-2 text-xs leading-5 text-warning">{departmentNote}</p>
      ) : null}
      {sizeNote ? <p className="mt-1 text-xs leading-5 text-warning">{sizeNote}</p> : null}
      <OrderEditorStatusQueuesFlags order={order} canManageOrderMoney={canManageOrderMoney} />
      <OrderEditorStatusQueuesDropi order={order} />
      <OrderEditorStatusQueuesTail order={order} actionError={actionError} />
    </>
  );
}
