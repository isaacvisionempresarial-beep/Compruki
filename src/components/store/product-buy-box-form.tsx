"use client";

import { useCart } from "@/components/store/cart-state";
import { formatCop } from "@/lib/format";
import { ProductBuyBoxUnavailable } from "@/components/store/product-buy-box-unavailable";
import { ProductBuyBoxVariantField } from "@/components/store/product-buy-box-variant-field";
import { ProductBuyBoxQuantityField } from "@/components/store/product-buy-box-quantity-field";
import { ProductBuyBoxFormTools } from "@/components/store/product-buy-box-form-tools";
import type { ProductBuyBoxFormProps } from "@/components/store/product-buy-box-form-types";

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
}: ProductBuyBoxFormProps) {
  const cart = useCart();

  if (!product.available) {
    return <ProductBuyBoxUnavailable />;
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
      <ProductBuyBoxVariantField
        product={product}
        variant={variant}
        onVariantChange={onVariantChange}
        variantError={variantError}
        needsSizeChoice={needsSizeChoice}
        sizeLabelCap={sizeLabelCap}
      />

      <ProductBuyBoxQuantityField quantity={quantity} onQuantityChange={onQuantityChange} />
      {canBuy && cart.ready ? (
        <p className="text-xs leading-5 text-muted">
          {`Quedarán ${nextQuantity} ${nextQuantity === 1 ? "unidad" : "unidades"} · ${formatCop(product.price * nextQuantity)} al recibir${already > 0 ? ` (ya había ${already})` : ""}${capped ? " · máx. 5" : ""}. No registra pedido ni es dinero cobrado.`}
        </p>
      ) : null}

      <ProductBuyBoxFormTools
        product={product}
        canBuy={canBuy}
        needsSizeChoice={needsSizeChoice}
        onGoCheckout={onGoCheckout}
        onAddToCart={onAddToCart}
      />
      <p className="text-xs leading-5 text-muted">Pedirlo lleva al pago. No confirma el pedido ni cobra. Agregarlo no registra pedido ni cobra.</p>
      {added ? (
        <p className="text-sm text-accent-strong" role="status">
          Quedó en el carrito. No registra pedido ni es dinero cobrado.
        </p>
      ) : null}
    </form>
  );
}
