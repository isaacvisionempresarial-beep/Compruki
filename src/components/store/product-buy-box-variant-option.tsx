import type { PublicProduct } from "@/server/catalog-store";

export function ProductBuyBoxVariantOption({ name, selected, sizeKind, onSelect }: { name: string; selected: boolean; sizeKind: PublicProduct["sizeKind"]; onSelect: () => void }) {
  return (
    <label className={`inline-flex cursor-pointer items-center rounded-[10px] border px-3 py-2 text-sm font-bold transition-colors ${selected ? "border-primary bg-accent-tint text-ink shadow-[0_0_0_1px_#222638]" : "border-line bg-card text-muted hover:border-primary-soft"}`}>
      <input type="radio" name="variant" value={name} checked={selected} className="sr-only" onChange={onSelect}
        title={`Elegir${sizeKind === "tamano" ? "lo" : "la"} no cambia el precio publicado ni crea un pedido.`} />
      {sizeKind === "tamano" ? `Tamaño ${name}` : `Talla ${name}`}
    </label>
  );
}
