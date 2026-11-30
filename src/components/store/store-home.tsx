"use client";

import { useMemo, useState } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { storePublicTagline, type StoreIdentity } from "@/lib/store-identity";
import { whatsAppHref } from "@/lib/store-order";
import { StoreHomeCatalogSection } from "@/components/store/store-home-catalog-section";
import { StoreHomeHeroSection } from "@/components/store/store-home-hero-section";
import { StoreHomeHowToSection } from "@/components/store/store-home-how-to-section";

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
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todas");
  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const product of products) {
      const label = product.category.trim();
      if (!label) continue;
      const key = label.toLocaleLowerCase("es");
      if (!seen.has(key)) seen.set(key, label);
    }
    return [...seen.entries()].sort((a, b) => a[1].localeCompare(b[1], "es"));
  }, [products]);
  const hasUncategorized = products.some((product) => !product.category.trim());
  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("es");
    return products.filter((product) => {
      const key = product.category.trim().toLocaleLowerCase("es");
      if (category === "sin" && key) return false;
      if (category !== "todas" && category !== "sin" && key !== category) return false;
      if (!needle) return true;
      const sizes = product.variants.join(" ");
      const sizeWord = product.sizeKind === "tamano" ? "tamaño tamaños" : product.sizeKind === "talla" ? "talla tallas" : "";
      return (
        key.includes(needle) ||
        product.title.toLocaleLowerCase("es").includes(needle) ||
        product.sku.toLocaleLowerCase("es").includes(needle) ||
        product.highlights.toLocaleLowerCase("es").includes(needle) ||
        product.answers.toLocaleLowerCase("es").includes(needle) ||
        sizes.toLocaleLowerCase("es").includes(needle) ||
        sizeWord.includes(needle)
      );
    });
  }, [products, query, category]);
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