"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { useCart } from "@/components/store/cart-state";
import { formatCop } from "@/lib/format";
import { sizeChoiceSentence } from "@/lib/catalog";

export function ProductBuyBoxForm({
  product,
  buyFormId,
  quantity,
  onQuantityChange,
  variant,
  onVariantChange,
  variantError,
  added,
  needsSizeChoice,
  canBuy,
  sizeLabelCap,
  nextQuantity,
  capped,
  already,
  onAddToCart,
  onGoCheckout,
}: {
  product: PublicProduct;
  buyFormId: string;
  quantity: number;
  onQuantityChange: (value: number) => void;
  variant: string;
  onVariantChange: (value: string) => void;
  variantError: boolean;
  added: boolean;
  needsSizeChoice: boolean;
  canBuy: boolean;
  sizeLabelCap: string;
  nextQuantity: number;
  capped: boolean;
  already: number;
  onAddToCart: () => void;
  onGoCheckout: () => void;
}) {
  const cart = useCart();

  if (!product.available) {
    return (
      <div className="mt-3 rounded-[10px] bg-coral-tint px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</p>
        <p className="mt-0.5 text-sm font-semibold text-coral-strong">
          Este producto está publicado, pero ahora no se puede pedir. El precio publicado no cambia.
        </p>
      </div>
    );
  }

  return (
    <form
      id={buyFormId}
      className="mt-2 space-y-2"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onAddToCart();
      }}
    >
      {product.variants.length > 0 && product.sizeKind ? (
        <fieldset>
          <legend className="w-full">
            <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Elección</span>
            <span className="mt-0.5 flex items-baseline justify-between gap-3">
              <span className="text-sm font-bold">
                {sizeLabelCap}:{" "}
                <span className="font-semibold text-muted">{variant || "elige uno"}</span>
              </span>
              <span className="text-[11px] font-normal text-muted">El precio no cambia.</span>
            </span>
          </legend>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {product.variants.map((name) => {
              const selected = variant === name;
              return (
                <label
                  key={name}
                  className={`inline-flex cursor-pointer items-center rounded-[10px] border px-3 py-2 text-sm font-bold transition-colors ${
                    selected
                      ? "border-primary bg-accent-tint text-ink shadow-[0_0_0_1px_#222638]"
                      : "border-line bg-card text-muted hover:border-primary-soft"
                  }`}
                >
                  <input
                    type="radio"
                    name="variant"
                    value={name}
                    checked={selected}
                    title={
                      product.sizeKind === "tamano"
                        ? "Elegirlo no cambia el precio publicado ni crea un pedido."
                        : "Elegirla no cambia el precio publicado ni crea un pedido."
                    }
                    className="sr-only"
                    onChange={() => onVariantChange(name)}
                  />
                  {product.sizeKind === "tamano" ? `Tamaño ${name}` : `Talla ${name}`}
                </label>
              );
            })}
          </div>
          <p className="mt-2 text-xs leading-5 text-muted" role="status">
            {needsSizeChoice
              ? `Elige ${product.sizeKind === "tamano" ? "el tamaño" : "la talla"} para poder pedir. El precio no cambia. Todavía no es un pedido.`
              : sizeChoiceSentence(product.sizeKind, variant)}
          </p>
          {variantError ? (
            <p role="alert" className="mt-1.5 text-sm font-medium text-danger">
              {product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla."}
            </p>
          ) : null}
        </fieldset>
      ) : null}

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <label className="mb-1.5 block text-xs font-extrabold" htmlFor="cantidad">
            Cantidad
          </label>
          <div className="inline-flex h-9 items-stretch overflow-hidden rounded-[10px] border border-line bg-card focus-within:border-accent focus-within:shadow-[0_0_0_3px_rgba(37,199,165,0.12)]">
            <button
              type="button"
              className="inline-flex w-9 shrink-0 items-center justify-center border-0 bg-card text-base leading-none text-muted hover:bg-accent-tint focus-visible:bg-accent-tint"
              aria-label="Disminuir cantidad"
              title="Cambiarla no registra pedido ni cobra."
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            >
              −
            </button>
            <input
              id="cantidad"
              title="Cambiarla no registra pedido ni cobra."
              type="text"
              inputMode="numeric"
              pattern="[1-5]"
              autoComplete="off"
              value={quantity}
              onChange={(event) => {
                const digits = event.target.value.replace(/\D/g, "");
                if (!digits) {
                  onQuantityChange(1);
                  return;
                }
                onQuantityChange(Math.min(5, Math.max(1, Number(digits.slice(-1)) || 1)));
              }}
              className="w-8 shrink-0 border-0 bg-card text-center text-sm font-bold tabular-nums outline-none [appearance:textfield]"
              aria-valuemin={1}
              aria-valuemax={5}
              aria-valuenow={quantity}
              role="spinbutton"
            />
            <button
              type="button"
              className="inline-flex w-9 shrink-0 items-center justify-center border-0 bg-card text-base leading-none text-muted hover:bg-accent-tint focus-visible:bg-accent-tint"
              aria-label="Aumentar cantidad"
              title="Cambiarla no registra pedido ni cobra."
              onClick={() => onQuantityChange(Math.min(5, quantity + 1))}
            >
              +
            </button>
          </div>
          <p className="mt-1 text-xs leading-5 text-muted">Cambiarla no registra pedido ni cobra.</p>
        </div>
        <div className="pb-1 text-xs leading-5 text-muted">
          <p className="font-extrabold text-ink">Envío aparte</p>
          <p>Según tu ciudad y dirección. Sin fecha prometida. No se cobra aquí.</p>
        </div>
      </div>
      {canBuy && cart.ready ? (
        <p className="text-xs leading-5 text-muted">
          {`Quedarán ${nextQuantity} ${nextQuantity === 1 ? "unidad" : "unidades"} · ${formatCop(product.price * nextQuantity)} al recibir${already > 0 ? ` (ya había ${already})` : ""}${capped ? " · máx. 5" : ""}. No registra pedido ni es dinero cobrado.`}
        </p>
      ) : null}

      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          disabled={!canBuy}
          title="Pedirlo lleva al pago. No confirma el pedido ni cobra."
          className="inline-flex h-9 w-full items-center justify-center sm:w-auto sm:min-w-56 rounded-[10px] bg-primary px-4 text-sm font-extrabold text-on-dark transition-colors enabled:hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-55"
          onClick={(event) => {
            event.preventDefault();
            onGoCheckout();
          }}
        >
          {needsSizeChoice
            ? product.sizeKind === "tamano"
              ? "Elige el tamaño"
              : "Elige la talla"
            : "Pedir · pagas al recibir"}
        </button>
        <button
          type="button"
          disabled={!canBuy}
          title="Agregarlo no registra pedido ni cobra."
          className="inline-flex h-9 w-full items-center justify-center sm:w-auto sm:min-w-56 rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink transition-colors enabled:hover:border-accent enabled:hover:bg-accent-tint disabled:cursor-not-allowed disabled:opacity-55"
          onClick={(event) => {
            event.preventDefault();
            onAddToCart();
          }}
        >
          Agregar al carrito
        </button>
      </nav>
      <p className="text-xs leading-5 text-muted">Pedirlo lleva al pago. No confirma el pedido ni cobra. Agregarlo no registra pedido ni cobra.</p>
      {added ? (
        <p className="text-sm text-accent-strong" role="status">
          Quedó en el carrito. No registra pedido ni es dinero cobrado.
        </p>
      ) : null}
    </form>
  );
}