"use client";

import { useCart } from "@/components/store/cart-state";
import { ProductBuyBoxUnavailable } from "@/components/store/product-buy-box-unavailable";
import { ProductBuyBoxFormBody } from "@/components/store/product-buy-box-form-body";
import type { ProductBuyBoxFormProps } from "@/components/store/product-buy-box-form-types";

export function ProductBuyBoxForm(props: ProductBuyBoxFormProps) {
  const cart = useCart();
  const { product, buyFormId, onAddToCart } = props;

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
      <ProductBuyBoxFormBody {...props} cartReady={cart.ready} />
    </form>
  );
}
