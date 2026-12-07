import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import { ProductBuyBoxQuantityStepper } from "@/components/store/product-buy-box-quantity-stepper";

export function ProductBuyBoxQuantityField({
  quantity,
  onQuantityChange,
  maxQty = CART_QTY_HARD_MAX,
}: {
  quantity: number;
  onQuantityChange: (value: number) => void;
  maxQty?: number;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <label className="mb-1.5 block text-xs font-extrabold" htmlFor="cantidad">
          Cantidad
        </label>
        <ProductBuyBoxQuantityStepper
          quantity={quantity}
          onQuantityChange={onQuantityChange}
          maxQty={maxQty}
        />
      </div>
      <div className="pb-1 text-xs leading-5 text-muted">
        <p className="font-extrabold text-ink">Envío incluido</p>
        <p>En el precio · Coordinamos la entrega.</p>
      </div>
    </div>
  );
}
