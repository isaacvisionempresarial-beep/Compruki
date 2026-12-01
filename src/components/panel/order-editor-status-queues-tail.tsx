import {
  dispatchQueueNote,
  prepareQueueNote,
  readyToDispatch,
  readyToPrepare,
} from "@/lib/store-order";
import type { OrderEditorStatusQueuesProps } from "@/components/panel/order-editor-status-queues-props";

export function OrderEditorStatusQueuesTail({
  order,
  actionError,
}: Pick<OrderEditorStatusQueuesProps, "order" | "actionError">) {
  return (
    <>
      {readyToPrepare(order) ? (
        <p className="mt-1 text-xs leading-5 text-warning">{prepareQueueNote(order)}</p>
      ) : null}
      {readyToDispatch(order) ? (
        <p className="mt-1 text-xs leading-5 text-warning">{dispatchQueueNote(order)}</p>
      ) : null}
      {actionError ? (
        <p role="alert" className="mt-2 text-xs font-semibold text-danger">
          {actionError}
        </p>
      ) : null}
    </>
  );
}
