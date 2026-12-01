import { StoreHomeHeroCopy } from "@/components/store/store-home-hero-copy";
import { StoreHomeHeroMedia } from "@/components/store/store-home-hero-media";
import type { PublicProduct } from "@/server/catalog-store";
import type { StoreIdentity } from "@/lib/store-identity";
export function StoreHomeHeroSection({ identity, tagline, contactHref, heroProduct }: {
  identity: StoreIdentity; tagline: string; contactHref: string | null; heroProduct: PublicProduct | null;
}) {
  return (
    <section className="store-hero elevate-1 store-rise relative overflow-hidden rounded-[20px] border border-line" aria-labelledby="tienda-marca" style={{ animationDelay: "40ms" }}>
      <div className="store-hero-glow" aria-hidden="true" />
      <div className="relative grid gap-5 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] sm:items-stretch sm:gap-6 sm:p-5 lg:gap-8">
        <StoreHomeHeroCopy identity={identity} tagline={tagline} contactHref={contactHref} />
        <StoreHomeHeroMedia heroProduct={heroProduct} />
      </div>
    </section>
  );
}
