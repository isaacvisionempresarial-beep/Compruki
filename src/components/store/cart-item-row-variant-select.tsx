import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { sizeChoiceLabel, type SizeKind } from "@/lib/catalog";
export type CartItemRowVariantProps = { line: CartLine; product: PublicProduct; onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void };
export function CartItemRowVariantSelect({ line, product, onSetVariant }: CartItemRowVariantProps) {
  const known = product.variants.includes(line.variant);
  return (
    <select value={known ? line.variant : ""} title={`Elegir${product.sizeKind === "tamano" ? "lo" : "la"} no cambia el precio ni registra pedido.`}
      onChange={(event) => onSetVariant(line.sku, line.variant, event.target.value, product.sizeKind ?? undefined)} className="mt-1 h-8 w-full max-w-[13rem] rounded-[8px] border border-line bg-canvas px-2 text-sm font-semibold">
      {known ? null : <option value="">{product.sizeKind === "tamano" ? "Elige el tamaño" : "Elige la talla"}</option>}
      {product.variants.map((name) => <option key={name} value={name}>{sizeChoiceLabel(product.sizeKind ?? undefined, name)}</option>)}
    </select>
  );
}
