import type { PublicProduct } from "@/server/catalog-store";
import { sizeChoiceSentence } from "@/lib/catalog";

export function ProductBuyBoxVariantField({
  product,
  variant,
  onVariantChange,
  variantError,
  needsSizeChoice,
  sizeLabelCap,
}: {
  product: PublicProduct;
  variant: string;
  onVariantChange: (value: string) => void;
  variantError: boolean;
  needsSizeChoice: boolean;
  sizeLabelCap: string;
}) {
  if (product.variants.length === 0 || !product.sizeKind) return null;

  return (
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
  );
}