import { ReasonAction } from "@/components/panel/order-panel-forms";
import { needsCustomerReason, type StoreOrder } from "@/lib/store-order";

type ActionFn = (payload: FormData) => void;
type ActionItem = ReturnType<typeof import("@/lib/store-order").actionsFor>[number];

export function OrderEditorToolsActionsReason({
  order,
  actions,
  action,
  pending,
  error,
}: {
  order: StoreOrder;
  actions: ActionItem[];
  action: ActionFn;
  pending: boolean;
  error: string | null;
}) {
  const reasonActions = actions.filter((item) => needsCustomerReason(item.id));
  if (reasonActions.length === 0) return null;
  return (
    <div className="mt-2 space-y-2">
      {reasonActions.map((item) => (
        <ReasonAction
          key={item.id}
          order={order}
          item={item}
          action={action}
          pending={pending}
          error={error?.includes("motivo") ? error : null}
        />
      ))}
    </div>
  );
}
