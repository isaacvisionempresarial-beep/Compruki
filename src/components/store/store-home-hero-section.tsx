import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { CatalogPhoto } from "@/components/store/product-thumb";
import type { PublicProduct } from "@/server/catalog-store";
import type { StoreIdentity } from "@/lib/store-identity";

export function StoreHomeHeroSection({
  identity,
  tagline,
  contactHref,
  heroProduct,
}: {
  identity: StoreIdentity;
  tagline: string;
  contactHref: string | null;
  heroProduct: PublicProduct | null;
}) {
  return (
    <section
      className="store-hero elevate-1 store-rise relative overflow-hidden rounded-[20px] border border-line"
      aria-labelledby="tienda-marca"
      style={{ animationDelay: "40ms" }}
    >
      <div className="store-hero-glow" aria-hidden="true" />
      <div className="relative grid gap-5 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] sm:items-stretch sm:gap-6 sm:p-5 lg:gap-8">
        <div className="flex min-w-0 flex-col justify-center">
          <div id="tienda-marca">
            <BrandLogo className="h-11 max-w-[15rem] sm:h-12 sm:max-w-[17rem]" priority />
          </div>
          <p className="mt-2 text-sm font-semibold text-ink">{identity.name}</p>
          <h1 className="store-display mt-2.5 max-w-[12ch] text-[2.35rem] leading-[0.98] font-extrabold tracking-[-0.045em] text-ink sm:text-[3rem]">
            Pagas al recibir
          </h1>
          <p className="mt-3 max-w-md text-sm leading-5 text-muted">{tagline}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href="#catalogo-publicado"
              title="Verlos no cambia los precios publicados ni crea un pedido."
              className="inline-flex h-10 items-center rounded-[12px] bg-primary px-4 text-sm font-semibold text-on-dark transition-[background-color,transform] hover:bg-primary-soft active:translate-y-px"
            >
              Ver productos
            </a>
            <Link
              href="/tienda/consultar"
              title="Consultar no cobra ni cambia el total guardado."
              className="inline-flex h-10 items-center rounded-[12px] border border-line bg-card/90 px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-card"
            >
              Consultar pedido
            </Link>
            {contactHref ? (
              <a
                href={contactHref}
                target="_blank"
                rel="noopener noreferrer"
                title="Abre WhatsApp a mano. Compruki no envía."
                className="inline-flex h-10 items-center rounded-[12px] border border-line bg-card/90 px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-card"
              >
                WhatsApp
              </a>
            ) : null}
          </div>
        </div>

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
      </div>
    </section>
  );
}