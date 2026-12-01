import { ProductBuyBoxQuantityStepper } from "@/components/store/product-buy-box-quantity-stepper";

export function ProductBuyBoxQuantityField({
  quantity,
  onQuantityChange,
}: {
  quantity: number;
  onQuantityChange: (value: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <label className="mb-1.5 block text-xs font-extrabold" htmlFor="cantidad">
          Cantidad
        </label>
        <ProductBuyBoxQuantityStepper quantity={quantity} onQuantityChange={onQuantityChange} />
        <p className="mt-1 text-xs leading-5 text-muted">Cambiarla no registra pedido ni cobra.</p>
      </div>
      <div className="pb-1 text-xs leading-5 text-muted">
        <p className="font-extrabold text-ink">Envío aparte</p>
        <p>Según tu ciudad y dirección. Sin fecha prometida. No se cobra aquí.</p>
      </div>
    </div>
  );
}
