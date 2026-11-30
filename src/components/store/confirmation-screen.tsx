"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/components/store/cart-state";
import { CustomerBuyerNote, CustomerCancel } from "@/components/store/confirmation-actions";
import { CustomerDelivery } from "@/components/store/confirmation-delivery";
import {
  deliveryFollowUp,
  nextStepCopy,
  OrderProgress,
} from "@/components/store/confirmation-progress";
import { CustomerProducts, ProductList } from "@/components/store/confirmation-products";
import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop, formatDay } from "@/lib/format";
import {
  customerPayLine,
  payableTotalLabel,
  orderWhatsAppText,
  whatsAppHref,
  type CustomerOrder,
} from "@/lib/store-order";

export type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";

export function ConfirmationScreen({
  order,
  justPlaced,
  repeated = false,
  images = [],
  sizes = [],
  token = "",
  storeName = "",
  storeWhatsapp = "",
}: {
  order: CustomerOrder;
  justPlaced: boolean;
  repeated?: boolean;
  images?: CustomerImages[];
  sizes?: CustomerSizeChoice[];
  token?: string;
  storeName?: string;
  storeWhatsapp?: string;
}) {
  const { clear } = useCart();
  const contactHref = storeWhatsapp
    ? whatsAppHref(storeWhatsapp, orderWhatsAppText(order.number, storeName))
    : null;

  useEffect(() => {
    if (justPlaced || repeated) clear();
  }, [clear, justPlaced, repeated]);

  const heroEyebrow = repeated ? "Pedido ya pendiente" : justPlaced ? "Pedido registrado" : "Tu pedido";
  const heroNote = repeated
    ? "Ya estaba pendiente con estos productos y esta dirección. No se creó otro. El total guardado no cambió."
    : `Lo dejaste el ${formatDay(order.createdAt.slice(0, 10))}. El total guardado no cambia.`;

  return (
    <div className="space-y-2.5">
      <section
        className="store-hero store-rise relative overflow-hidden rounded-[18px] border border-line bg-card"
        style={{ animationDelay: "40ms" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-card via-card to-[#e8eef5]" aria-hidden="true" />
        <div className="store-hero-glow pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative z-10 grid items-center gap-3 p-3.5 sm:grid-cols-[minmax(0,1fr)_minmax(8.5rem,12.5rem)] sm:gap-4 sm:p-4">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">{heroEyebrow}</p>
            <h1 className="store-display mt-1 text-[1.7rem] leading-tight font-extrabold tracking-[-0.03em]">{order.number}</h1>
            <p className="mt-1.5 inline-flex items-center rounded-[8px] bg-accent/15 px-2 py-0.5 text-xs font-bold text-accent-strong">
              {STATUS_LABEL[order.status]}
            </p>
            <p className="mt-1.5 text-sm leading-5 text-muted">{heroNote}</p>
          </div>
          <div className="relative isolate mx-auto w-full max-w-[12.5rem] sm:mx-0 sm:justify-self-end" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/store/order-hero.jpg?v=1"
              alt=""
              width={640}
              height={360}
              decoding="async"
              className="h-24 w-full rounded-[14px] object-cover object-center ring-1 ring-line/80 sm:h-28"
            />
          </div>
        </div>
      </section>

      <section
        className="store-rise elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5"
        style={{ animationDelay: "90ms" }}
        aria-labelledby="siguiente-paso"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ahora</p>
            <h2 id="siguiente-paso" className="mt-0.5 text-sm font-semibold">
              Siguiente paso
            </h2>
            <p className="mt-1 text-sm leading-5 text-ink">{nextStepCopy(order)}</p>
            <p className="mt-1 text-xs leading-5 text-muted">{deliveryFollowUp(order.status, Boolean(contactHref))}</p>
          </div>
          {contactHref ? (
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              title="Abre WhatsApp a mano. Compruki no envía. El total guardado no cambia."
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
            >
              WhatsApp
            </a>
          ) : null}
        </div>
      </section>

      <div className="store-rise space-y-2.5" style={{ animationDelay: "140ms" }}>
        <OrderProgress order={order} sizes={sizes} />

        <div className="grid gap-2.5 lg:grid-cols-2">
          {order.status === "pendiente_confirmacion" && token ? (
            <CustomerDelivery order={order} token={token} />
          ) : (
            <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5 text-sm leading-5">
              <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Destino</p>
              <h2 className="mt-0.5 text-sm font-semibold">Entrega</h2>
              <dl className="mt-2 space-y-1">
                <div>
                  <dt className="sr-only">Nombre</dt>
                  <dd className="font-semibold">{order.customerName}</dd>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-muted">
                  <dd>{order.phone}</dd>
                  {order.document ? <dd>Cédula {order.document}</dd> : null}
                </div>
                <div>
                  <dt className="sr-only">Dirección</dt>
                  <dd>
                    {order.address}
                    {order.reference ? ` · ${order.reference}` : ""}
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Ciudad</dt>
                  <dd className="text-muted">
                    {order.city}
                    {order.department ? ` · ${order.department}` : ""}
                  </dd>
                </div>
              </dl>
              <p className="mt-2 inline-flex rounded-[8px] border border-line bg-canvas px-2 py-1 text-xs font-semibold">
                Pago contra entrega
              </p>
            </section>
          )}

          {order.status === "pendiente_confirmacion" && token ? (
            <CustomerProducts order={order} token={token} images={images} sizes={sizes} />
          ) : (
            <ProductList order={order} images={images} />
          )}
        </div>

        <p className="px-0.5 text-xs leading-5 text-muted">
          {customerPayLine(order.status, order.collected)} Sin guía ni fecha exacta.
        </p>

        {order.status === "pendiente_confirmacion" && token ? (
          <details className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
            <summary className="cursor-pointer">
              <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuidado</span>
              <span className="mt-0.5 block text-sm font-semibold text-ink">Aviso para la tienda y cancelar</span>
            </summary>
            <div className="mt-2 space-y-2">
              <CustomerBuyerNote orderId={order.id} token={token} note={order.buyerNote} />
              <CustomerCancel order={order} token={token} />
            </div>
          </details>
        ) : order.buyerNote ? (
          <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2 text-sm leading-5">
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso</p>
            <h2 className="mt-0.5 text-sm font-semibold">Aviso para la tienda</h2>
            <p className="mt-1">{order.buyerNote}</p>
          </section>
        ) : null}

        <nav aria-label="Vista" className="flex flex-wrap items-center gap-2 pt-0.5">
          <Link
            href="/tienda"
            title="Volver no cobra. El total guardado no cambia."
            className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark"
          >
            Volver a la tienda
          </Link>
          <Link
            href="/tienda/condiciones"
            title="Leerlas no cobra. El total guardado no cambia."
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Condiciones
          </Link>
        </nav>
      </div>
    </div>
  );
}
