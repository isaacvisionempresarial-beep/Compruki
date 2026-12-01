"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { storePublicTagline, type StoreIdentity } from "@/lib/store-identity";
import { whatsAppHref } from "@/lib/store-order";
import { StoreHomeCatalogSection } from "@/components/store/store-home-catalog-section";
import { StoreHomeHeroSection } from "@/components/store/store-home-hero-section";
import { StoreHomeHowToSection } from "@/components/store/store-home-how-to-section";
import { useStoreHomeFilters } from "@/components/store/store-home-filters";

export function StoreHome({
  products,
  identity,
}: {
  products: PublicProduct[];
  identity: StoreIdentity;
}) {
  const tagline = storePublicTagline(identity);
  const contactHref = identity.whatsapp
    ? whatsAppHref(identity.whatsapp, `Hola. Escribo por ${identity.name}.`)
    : null;
  const { query, setQuery, category, setCategory, categories, hasUncategorized, visible } =
    useStoreHomeFilters(products);
  const heroProduct = products.find((product) => product.hasImage) ?? products[0] ?? null;

  return (
    <div className="store-home space-y-3">
      <StoreHomeHeroSection identity={identity} tagline={tagline} contactHref={contactHref} heroProduct={heroProduct} />

      <div
        className="store-rise grid gap-3 lg:grid-cols-[minmax(14.5rem,16.5rem)_minmax(0,1fr)] lg:items-start"
        style={{ animationDelay: "140ms" }}
      >
        <StoreHomeHowToSection />

        <StoreHomeCatalogSection
          products={products}
          visible={visible}
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          categories={categories}
          hasUncategorized={hasUncategorized}
        />
      </div>
    </div>
  );
}
