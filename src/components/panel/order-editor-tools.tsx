import { OrderEditorToolsActions } from "@/components/panel/order-editor-tools-actions";
import { OrderEditorToolsBlocked } from "@/components/panel/order-editor-tools-blocked";
import { OrderEditorToolsPreviews } from "@/components/panel/order-editor-tools-previews";
import {
  actionsFor,
  confirmSizeError,
  prepareDropiError,
  resolveIncidenceError,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

type ActionFn = (payload: FormData) => void;

export function OrderEditorTools({
  order,
  sizeGuides,
  canManageOrderMoney,
  action,
  pending,
  error,
}: {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  canManageOrderMoney: boolean;
  action: ActionFn;
  pending: boolean;
  error: string | null;
}) {
  const actions = actionsFor(order, sizeGuides);
  const confirmBlocked = order.status === "pendiente_confirmacion" ? confirmSizeError(order, sizeGuides) : null;
  const resolveBlocked = resolveIncidenceError(order);

  return (
    <section
      className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="pedido-herramientas"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</p>
      <h2 id="pedido-herramientas" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Herramientas del pedido
      </h2>
      {actions.length > 0 || prepareDropiError(order) || resolveBlocked || confirmBlocked ? (
        <>
          <OrderEditorToolsActions
            order={order}
            sizeGuides={sizeGuides}
            canManageOrderMoney={canManageOrderMoney}
            action={action}
            pending={pending}
            error={error}
          />
          <OrderEditorToolsBlocked
            order={order}
            confirmBlocked={confirmBlocked}
            resolveBlocked={resolveBlocked}
          />
          <OrderEditorToolsPreviews order={order} actions={actions} />
        </>
      ) : (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            No hay una herramienta disponible en este estado. No cobra. El total guardado no cambia.
          </p>
        </div>
      )}
    </section>
  );
}