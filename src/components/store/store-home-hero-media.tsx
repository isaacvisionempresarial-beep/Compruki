import Link from "next/link";
import { CatalogPhoto } from "@/components/store/product-thumb";
import type { PublicProduct } from "@/server/catalog-store";

export function StoreHomeHeroMedia({ heroProduct }: { heroProduct: PublicProduct | null }) {
  return (
    <div className="relative min-h-[220px] overflow-hidden rounded-[16px] sm:min-h-[280px]">
      {heroProduct?.hasImage ? (
        <Link
          href={`/tienda/producto/${heroProduct.sku}`}
          title="Abrirla no cambia el precio publicado ni crea un pedido."
          className="group absolute inset-0 outline-none"
          aria-label={`Ver ${heroProduct.title}`}
        >
          <div className="store-hero-photo-live h-full w-full">
            <CatalogPhoto
              sku={heroProduct.sku}
              alt={heroProduct.title}
              frameClassName="h-full min-h-[220px] sm:min-h-[280px]"
              imgClassName="h-full min-h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:min-h-[280px]"
            />
          </div>
        </Link>
      ) : (
        <div className="grid h-full min-h-[220px] place-items-center bg-gradient-to-br from-subtle to-accent-tint/50 px-6 text-center sm:min-h-[280px]">
          <div>
            <p className="store-display text-lg font-extrabold tracking-tight text-ink">Tu catálogo aquí</p>
            <p className="mt-1 text-sm leading-5 text-muted">Cuando publiques productos, esta portada cobra vida.</p>
          </div>
        </div>
      )}
    </div>
  );
}
