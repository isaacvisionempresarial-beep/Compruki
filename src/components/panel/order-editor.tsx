"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  AddProductForm,
  BuyerNoteReview,
  CatalogCostForm,
  ClosedDepartmentForm,
  CustomerNote,
  DeliveryForm,
  FormTools,
  FreightForm,
  IncidenceReasonForm,
  InternalNoteForm,
  LinesForm,
  ReasonAction,
  ReturnReasonForm,
  buttonTone,
  moneyNote,
  moneyStatusAction,
} from "@/components/panel/order-panel-forms";
import { OrderCrmPanel } from "@/components/panel/order-crm-panel";
import { OrderMessageDraftPanel } from "@/components/panel/order-message-draft-panel";
import { OrderPreparePanel } from "@/components/panel/order-prepare-panel";
import { OrderReadingPanel } from "@/components/panel/order-reading-panel";
import { OrderSupportDraftPanel } from "@/components/panel/order-support-draft-panel";
import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft";
import type { OrderPreparePack } from "@/server/agent-order-prepare";
import type { OrderReading } from "@/server/agent-order-reading";
import type { SupportResolutionDraft } from "@/server/agent-support-draft";
import { blockedDropiAnswer } from "@/lib/dropi-provider";
import { cx } from "@/lib/cx";
import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop, formatDay } from "@/lib/format";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";
import {
  actionsFor,
  awaitsDropiNumber,
  canEditDelivery,
  canEditLines,
  canNoteDropiNumber,
  collectedWithoutCost,
  confirmQueueNote,
  confirmSizeError,
  applyOrderAction,
  customerMessage,
  dispatchQueueNote,
  storedUtilityCaveat,
  lineName,
  missingDepartmentNote,
  missingSizeNote,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  needsClosedDepartment,
  needsIncidenceReason,
  needsReturnReason,
  needsReturnFreight,
  prepareDropiError,
  prepareQueueNote,
  resolveIncidenceError,
  orderFocusHref,
  ORDER_DETAIL_SECTION_IDS,
  orderDetailSectionHref,
  syncFocusHref,
  readyToConfirm,
  readyToDispatch,
  readyToPrepare,
  samePhoneMatches,
  needsCustomerReason,
  costDrift,
  costDriftNote,
  priceDrift,
  orderPriceStayNote,
  payableTotalLabel,
  accountHoldNote,
  orderCostCopyNote,
  orderMargin,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
  type SizeGuide,
} from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
import { updateOrderAction, type UpdateOrderState } from "@/server/store-actions";

const initialState: UpdateOrderState = { error: null, orderId: null };
const historyGrid = "md:grid-cols-[7rem_9rem_minmax(0,1fr)]";

export function OrderEditor({
  order,
  orders,
  products,
  sizeGuides,
  priceGuides = [],
  costGuides,
  canManageOrderMoney = false,
  orderReading = null,
  orderReadingEnabled = true,
  orderReadingError = null,
  orderPrepare = null,
  orderPrepareEnabled = true,
  orderPrepareError = null,
  customerDraft = null,
  customerDraftEnabled = true,
  customerDraftError = null,
  supportDraft = null,
  supportDraftEnabled = true,
  supportDraftError = null,
  followupFlash = false,
  followupError = null,
}: {
  order: StoreOrder;
  orders: StoreOrder[];
  products: OrderableProduct[];
  sizeGuides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney?: boolean;
  orderReading?: OrderReading | null;
  orderReadingEnabled?: boolean;
  orderReadingError?: string | null;
  orderPrepare?: OrderPreparePack | null;
  orderPrepareEnabled?: boolean;
  orderPrepareError?: string | null;
  customerDraft?: CustomerMessageDraft | null;
  customerDraftEnabled?: boolean;
  customerDraftError?: string | null;
  supportDraft?: SupportResolutionDraft | null;
  supportDraftEnabled?: boolean;
  supportDraftError?: string | null;
  followupFlash?: boolean;
  followupError?: string | null;
}) {
  const [state, action, pending] = useActionState(updateOrderAction, initialState);
  const margin = orderMargin(order);
  const costNote = costDriftNote(costDrift(order, costGuides));
  const copyNote = orderCostCopyNote(order, costGuides);
  const priceStay = orderPriceStayNote(order, priceGuides);
  const actions = actionsFor(order, sizeGuides);
  const sizeConfirmError = confirmSizeError(order, sizeGuides);
  const confirmBlocked = order.status === "pendiente_confirmacion" ? sizeConfirmError : null;
  const resolveBlocked = resolveIncidenceError(order);
  const phoneMatches = samePhoneMatches(order, orders);
  const departmentNote = missingDepartmentNote(order);
  const sizeNote = missingSizeNote(order, sizeGuides);
  usePanelSectionHash(ORDER_DETAIL_SECTION_IDS);
  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      {!canManageOrderMoney ? (
        <section className="elevate-1 mb-3 rounded-[14px] border border-line bg-card px-3 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Alcance</p>
          <p className="mt-1 text-sm text-muted">
            Solo el propietario anota el flete, el recaudo, copia el costo de la ficha, cambia cantidades o productos y
            marca o quita el cobro. Puedes seguir el estado, la entrega, la talla o el tamaño y el aviso al cliente.
          </p>
        </section>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
          <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">{order.number}</h1>
          <p className="mt-1 text-xs text-muted">
            {formatDay(order.createdAt.slice(0, 10))} · {order.customerName} · {order.city}
            {order.department ? ` · ${order.department}` : ""}. El total guardado no cambia.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusPill status={order.status} />
            {order.collected ? <CollectedPill /> : null}
          </div>
        </div>
        <div className="shrink-0">
          <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <Link
              href="/panel/pedidos"
              className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
            >
              Volver a pedidos
            </Link>
            {canNoteDropiNumber(order) ? (
              <Link
                href={syncFocusHref(order.number)}
                className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
              >
                Sincronización
              </Link>
            ) : null}
          </nav>
        </div>
      </div>

<section className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-resumen">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Situación</p>
        <h2 id="pedido-resumen" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Estado</h2>
        <p className="mt-2 text-sm font-extrabold tabular-nums">Total guardado {formatCop(order.total)}</p>
        <p className={cx("mt-1 text-xs leading-5", collectedWithoutCost(order) ? "text-warning" : "text-muted")}>
          {moneyNote(order, margin)}
        </p>
        {priceStay ? <p className="mt-2 text-sm leading-5 text-warning">{priceStay}</p> : null}
        {costNote ? <p className="mt-2 text-sm leading-5 text-warning">{costNote}</p> : null}
        {copyNote ? <p className="mt-1 text-sm leading-5">{copyNote}</p> : null}
        {priceDrift(order, priceGuides).length > 0 || costNote ? (
          accountHoldNote(order.status) ? <p className="mt-2 text-sm leading-5 text-warning">{accountHoldNote(order.status)}</p> : null
        ) : null}
        {readyToConfirm(order, sizeGuides) ? (
          <p className="mt-2 text-xs leading-5 text-warning">{confirmQueueNote(order, sizeGuides)}</p>
        ) : departmentNote ? (
          <p className="mt-2 text-xs leading-5 text-warning">{departmentNote}</p>
        ) : null}
        {sizeNote ? <p className="mt-1 text-xs leading-5 text-warning">{sizeNote}</p> : null}
        {needsIncidenceReason(order) ? (
          <p className="mt-1 text-xs leading-5 text-warning">Falta el motivo de la incidencia. Sin él no se resuelve.</p>
        ) : null}
        {needsReturnReason(order) ? (
          <p className="mt-1 text-xs leading-5 text-warning">Falta el motivo de la devolución.</p>
        ) : null}
        {needsReturnFreight(order) ? (
          <p className="mt-1 text-xs leading-5 text-warning">
            Falta el flete de devolución. Vacío no resta.
            {canManageOrderMoney ? "" : " Lo anota el propietario."}
          </p>
        ) : null}
        {order.campaignEntry ? (
          <p className="mt-1 text-xs text-accent-strong">
            Entró por campaña. No es gasto publicitario. El total guardado es el precio publicado de ese momento.
          </p>
        ) : null}
        {awaitsDropiNumber(order) || needsIncidenceDropiNumber(order) || needsClosedDropiNumber(order) ? (
          <p className="mt-1 text-xs leading-5 text-warning">
            Falta número Dropi —{" "}
            <Link
              href={orderDetailSectionHref(order.number, "pedido-dropi")}
             
              className="font-semibold underline decoration-warning/40 underline-offset-2 hover:decoration-warning"
            >
              ver en este pedido
            </Link>
            {" · "}
            <Link
              href={syncFocusHref(order.number)}
              className="font-semibold underline decoration-warning/40 underline-offset-2 hover:decoration-warning"
            >
              abrir Sincronización
            </Link>
            .
          </p>
        ) : null}
        {readyToPrepare(order) ? (
          <p className="mt-1 text-xs leading-5 text-warning">{prepareQueueNote(order)}</p>
        ) : null}
        {readyToDispatch(order) ? (
          <p className="mt-1 text-xs leading-5 text-warning">{dispatchQueueNote(order)}</p>
        ) : null}
        {state.orderId === order.id && state.error ? (
          <p role="alert" className="mt-2 text-xs font-semibold text-danger">{state.error}</p>
        ) : null}
      </section>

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

      <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-herramientas">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</p>
        <h2 id="pedido-herramientas" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Herramientas del pedido</h2>
        {actions.length > 0 || prepareDropiError(order) || resolveBlocked || confirmBlocked ? (
          <>
          {actions.some((item) => needsCustomerReason(item.id)) ? (
            <div className="mt-2 space-y-2">
              {actions
                .filter((item) => needsCustomerReason(item.id))
                .map((item) => (
                  <ReasonAction
                    key={item.id}
                    order={order}
                    item={item}
                    action={action}
                    pending={pending}
                    error={state.orderId === order.id && state.error?.includes("motivo") ? state.error : null}
                  />
                ))}
            </div>
          ) : null}
          {actions.some((item) => !needsCustomerReason(item.id)) ? (
            <FormTools className="mt-2">
              {actions
                .filter((item) => !needsCustomerReason(item.id))
                .map((item) => (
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
          ) : null}
          <p className="mt-2 text-xs leading-5 text-muted">
            Estas herramientas no cambian el total guardado ni el precio de las líneas. No cobran en esta pantalla.
            {actions.some((item) => item.id === "entregar")
              ? " Marcar entregado no anota el cobro ni la utilidad realizada."
              : ""}
          </p>
          {!canManageOrderMoney && actions.some((item) => moneyStatusAction(item.id)) ? (
            <p className="mt-2 text-sm leading-5 text-muted">Solo el propietario marca o quita el cobro. No cobra en esta pantalla.</p>
          ) : null}
          {confirmBlocked || prepareDropiError(order) || resolveBlocked ? (
            <details className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
              <summary className="cursor-pointer">
                <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Bloqueo</span>
                <span className="mt-0.5 block text-sm font-semibold text-muted">Herramientas bloqueadas y mensaje al cliente</span>
              </summary>
              <FormTools className="mt-2">
                {confirmBlocked ? (
                  <button
                    type="button"
                    disabled
                    title="Sigue bloqueado. No cobra ni cambia el total guardado."
                    className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted"
                  >
                    Confirmar pedido
                  </button>
                ) : null}
                {prepareDropiError(order) ? (
                  <button
                    type="button"
                    disabled
                    title="Sigue bloqueado. No cobra ni cambia el total guardado."
                    className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted"
                  >
                    Pasar a preparación
                  </button>
                ) : null}
                {resolveBlocked ? (
                  <button
                    type="button"
                    disabled
                    title="Sigue bloqueado. No cobra ni cambia el total guardado."
                    className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted"
                  >
                    Resolver incidencia
                  </button>
                ) : null}
              </FormTools>
              {confirmBlocked ? (
                <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
                  «Confirmar pedido» sigue bloqueado. {confirmBlocked} Confirmar no cambia el total guardado. Si más adelante anotas esa elección y usas
                  el botón, el mensaje para el cliente queda así.
                  <span className="mt-1 block font-normal text-muted">
                    {customerMessage({ ...order, status: "confirmado" })}
                  </span>
                </p>
              ) : null}
              {prepareDropiError(order) ? (
                <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
                  «Pasar a preparación» sigue bloqueado hasta anotar un número en{" "}
                  <Link
                    href={orderDetailSectionHref(order.number, "pedido-dropi")}
                   
                    className="font-semibold text-accent-strong"
                  >
                    este pedido
                  </Link>
                  {" o en "}
                  <Link
                    href={syncFocusHref(order.number)}
                    className="font-semibold text-accent-strong"
                  >
                    Sincronización
                  </Link>
                  . {blockedDropiAnswer("createOrder").detail} Pasar a preparación no cambia el total guardado. Si más
                  adelante anotas ese número y usas el botón, el mensaje para el cliente queda así.
                  <span className="mt-1 block font-normal text-muted">
                    {customerMessage({ ...order, status: "en_preparacion" })}
                  </span>
                </p>
              ) : null}
              {resolveBlocked ? (
                <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
                  «Resolver incidencia» sigue bloqueado. {resolveBlocked} El total guardado no cambia. Si más adelante guardas un motivo y usas el
                  botón, el pedido vuelve a confirmado.
                  {prepareDropiError({ ...order, status: "confirmado" })
                    ? " «Pasar a preparación» seguiría bloqueado hasta anotar un número a mano."
                    : ""}{" "}
                  El mensaje para el cliente deja de hablar de la incidencia y queda así.
                  <span className="mt-1 block font-normal text-muted">
                    {customerMessage({ ...order, status: "confirmado" })}
                  </span>
                </p>
              ) : null}
            </details>
          ) : null}
          {actions.filter((item) => !needsCustomerReason(item.id)).length > 0 ? (
            <details className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
              <summary className="cursor-pointer">
                <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
                <span className="mt-0.5 block text-sm font-semibold text-muted">Si más adelante… mensaje al cliente</span>
              </summary>
              {actions
                .filter((item) => !needsCustomerReason(item.id))
                .map((item) => {
                  const next = applyOrderAction(order, item.id);
                  if (!next.order) return null;
                  const previewOrder = item.id === "resolver" ? next.order : { ...next.order, customerReason: undefined };
                  return (
                    <p key={`aviso-${item.id}`} className="mt-3 max-w-xl text-sm leading-5 text-ink">
                      Si usas «{item.label}», el mensaje para el cliente queda así. El total guardado no cambia.
                      <span className="mt-1 block font-normal text-muted">{customerMessage(previewOrder)}</span>
                    </p>
                  );
                })}
            </details>
          ) : null}
          </>
        ) : (
          <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
            <p className="mt-0.5 text-sm text-muted">No hay una herramienta disponible en este estado. No cobra. El total guardado no cambia.</p>
          </div>
        )}
      </section>

      <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
<section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-productos">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Líneas</p>
        <h2 id="pedido-productos" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Productos</h2>
        {canEditLines(order) ? (
          <>
            <LinesForm order={order} products={products} canManageOrderMoney={canManageOrderMoney} />
            {canManageOrderMoney ? (
              <AddProductForm order={order} products={products} />
            ) : (
              <p className="mt-3 text-sm text-muted">Solo el propietario agrega productos a este pedido. No cobra. No es dinero cobrado.</p>
            )}
          </>
        ) : (
          <>
            <ul className="mt-3 space-y-1 text-sm">
              {order.lines.map((line) => (
                <li key={`${line.sku}:${line.variant ?? ""}`}>
                  {line.quantity} × {lineName(line)} · precio guardado {formatCop(line.unitPrice * line.quantity)}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs leading-5 text-muted">
              Es el precio guardado en este pedido. Cambiar la ficha después no lo reescribe. No es dinero cobrado.
            </p>
          </>
        )}
        {priceStay ? <p className="mt-2 text-sm leading-5 text-warning">{priceStay}</p> : null}
        <p className="mt-2 text-sm font-extrabold tabular-nums">
          {payableTotalLabel(order.status)} {formatCop(order.total)}
        </p>
        <CatalogCostForm order={order} guides={costGuides} canManageOrderMoney={canManageOrderMoney} />
        <FreightForm order={order} canManageOrderMoney={canManageOrderMoney} />
      </section>

<section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-entrega">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Destino</p>
        <h2 id="pedido-entrega" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Entrega</h2>
        <p className="mt-2 text-sm text-muted">
          {order.phone}
          {order.document ? ` · Cédula ${order.document}` : ""}
          {" · "}
          {order.address}
          {order.reference ? ` · ${order.reference}` : ""}
        </p>
        {order.phone ? (
          <p className="mt-2">
            <Link
              href={`/panel/inbox?phone=${encodeURIComponent(order.phone)}&name=${encodeURIComponent(order.customerName || "")}`}
              className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-xs font-semibold text-ink hover:bg-subtle"
            >
              Abrir en Inbox
            </Link>
          </p>
        ) : null}
        {phoneMatches.length > 0 ? (
          <div className="mt-3">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">También</p>
            <p className="mt-0.5 text-sm font-semibold">Este celular también está en</p>
            <ul className="mt-1 space-y-1">
              {phoneMatches.map((item) => (
                <li key={item.id}>
                  <a href={orderFocusHref(item.number)} className="text-sm font-semibold underline-offset-2 hover:underline">
                    {item.number}
                  </a>
                  <span className="text-sm text-muted"> · {STATUS_LABEL[item.status]}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {order.buyerNote ? <BuyerNoteReview order={order} /> : null}
        {canEditDelivery(order) ? <DeliveryForm order={order} /> : null}
        {needsClosedDepartment(order) ? <ClosedDepartmentForm order={order} /> : null}
      </section>
      </div>

<section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-dropi">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dropi</p>
        <h2 id="pedido-dropi" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Sincronización</h2>
        {canNoteDropiNumber(order) ? (
          <>
          <p className="mt-1.5 text-xs leading-5 text-ink">
            {order.providerRef
              ? `Número: ${order.providerRef}. `
              : "Falta el número de Dropi. "}
            No se envía desde aquí.
          </p>
          <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <Link href={syncFocusHref(order.number)} className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">
              Abrir sincronización
            </Link>
          </nav>
          <p className="mt-2 text-xs leading-5 text-muted"> El total guardado no cambia.</p>
          </>
        ) : (
          <p className="mt-1.5 text-xs leading-5 text-muted">
            El número se anota después de confirmar. Dropi no está conectado.
          </p>
        )}
      </section>

      <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-avisos">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Notas</p>
        <h2 id="pedido-avisos" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Avisos y motivos</h2>
        <div className="mt-2 grid gap-3 xl:grid-cols-2">
          <InternalNoteForm order={order} />
          <IncidenceReasonForm order={order} />
          <ReturnReasonForm order={order} />
          <CustomerNote order={order} />
        </div>
      </section>

      <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-historial">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Registro</p>
        <h2 id="pedido-historial" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Historial</h2>
        {order.history.length > 0 ? (
          <div className="mt-2 overflow-hidden rounded-[10px] border border-line">
            {storedUtilityCaveat(order) ? (
              <p className="border-b border-line px-3 py-2 text-xs leading-5 text-warning">{storedUtilityCaveat(order)}</p>
            ) : null}
            <div className={cx("hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid", historyGrid)}>
              <span>Fecha</span>
              <span>Quién</span>
              <span>Cambio</span>
            </div>
            <ol className="divide-y divide-line text-sm">
              {order.history.map((event) => (
                <li key={event.id} className={cx("grid items-start gap-1 px-3 py-2 md:gap-4", historyGrid)}>
                  <span>
                    <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">Fecha</span>
                    {formatDay(event.at.slice(0, 10))}
                  </span>
                  <span>
                    <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">Quién</span>
                    {event.actorName}
                  </span>
                  <span className="text-muted">
                    <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">Cambio</span>
                    {event.summary}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="mt-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
            <p className="mt-0.5 text-sm text-muted">Todavía no hay movimientos anotados.</p>
          </div>
        )}
      </section>
    </div>
  );
}
