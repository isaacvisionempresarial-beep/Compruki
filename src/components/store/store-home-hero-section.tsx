import { BrandLogo } from "@/components/brand/brand-logo";
import { StoreHomeHeroCtas } from "@/components/store/store-home-hero-ctas";
import { StoreHomeHeroMedia } from "@/components/store/store-home-hero-media";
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
          <StoreHomeHeroCtas contactHref={contactHref} />
        </div>
        <StoreHomeHeroMedia heroProduct={heroProduct} />
      </div>
    </section>
  );
}
