import {
  buttonTone,
  FormTools,
  moneyStatusAction,
} from "@/components/panel/order-panel-forms";
import { needsCustomerReason, type StoreOrder } from "@/lib/store-order";

type ActionFn = (payload: FormData) => void;
type ActionItem = ReturnType<typeof import("@/lib/store-order").actionsFor>[number];

export function OrderEditorToolsActionsSimple({
  order,
  actions,
  canManageOrderMoney,
  action,
  pending,
}: {
  order: StoreOrder;
  actions: ActionItem[];
  canManageOrderMoney: boolean;
  action: ActionFn;
  pending: boolean;
}) {
  const simpleActions = actions.filter((item) => !needsCustomerReason(item.id));
  if (simpleActions.length === 0) return null;
  return (
    <FormTools className="mt-2">
      {simpleActions.map((item) => (
        <form key={item.id} action={action} className="contents">
          <input type="hidden" name="orderId" value={order.id} />
          <input type="hidden" name="intent" value={item.id} />
          <button
            type="submit"
            title="No cambia el total guardado ni cobra en esta pantalla."
            disabled={pending || (moneyStatusAction(item.id) && !canManageOrderMoney)}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] px-3 text-sm font-semibold ${
              pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
            } ${buttonTone[item.tone]}`}
          >
            {item.label}
          </button>
        </form>
      ))}
    </FormTools>
  );
}
