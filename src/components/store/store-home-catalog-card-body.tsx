import type { PublicProduct } from "@/server/catalog-store";
import { StoreHomeCatalogCardPrice, StoreHomeCatalogCardStatus } from "@/components/store/store-home-catalog-card-parts";

export function StoreHomeCatalogCardBody({ product }: { product: PublicProduct }) {
  return (
    <div className="flex flex-col gap-1.5 p-3">
      <StoreHomeCatalogCardStatus product={product} />
      <h3 className="store-display line-clamp-2 text-[15px] leading-5 font-bold tracking-tight">{product.title}</h3>
      {product.sizeKind && product.variants.length > 0 ? <p className="line-clamp-1 text-xs text-muted">{product.sizeKind === "tamano" ? "Tamaños" : "Tallas"}: {product.variants.join(", ")}</p> : null}
      <StoreHomeCatalogCardPrice product={product} />
      <p className="text-[11px] leading-4 text-muted">Pagas al recibir · Envío aparte</p>
    </div>
  );
}
