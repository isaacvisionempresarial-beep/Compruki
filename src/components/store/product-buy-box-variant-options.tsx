import type { PublicProduct } from "@/server/catalog-store";

export function ProductBuyBoxVariantOptions({
  product,
  variant,
  onVariantChange,
}: {
  product: PublicProduct;
  variant: string;
  onVariantChange: (value: string) => void;
}) {
  return (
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
  );
}
