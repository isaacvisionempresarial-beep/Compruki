"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PublicProduct } from "@/server/catalog-store";
import { PhotoCarousel } from "@/components/photo-carousel";
import { CatalogPhoto } from "@/components/store/product-thumb";
import { formatCop } from "@/lib/format";
import { cx } from "@/lib/cx";
import { storeEmptyMessage, StoreHomeCategoryChip } from "@/components/store/store-home-shared";

export function StoreHomeCatalogSection({
  products,
  visible,
  query,
  setQuery,
  category,
  setCategory,
  categories,
  hasUncategorized,
}: {
  products: PublicProduct[];
  visible: PublicProduct[];
  query: string;
  setQuery: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  categories: [string, string][];
  hasUncategorized: boolean;
}) {
  const router = useRouter();

  return (
    <section className="min-w-0" aria-labelledby="catalogo-publicado">
      <div className="mb-2 flex flex-wrap items-end justify-between gap-2 px-0.5">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Catálogo</p>
          <h2 id="catalogo-publicado" className="mt-0.5 scroll-mt-24 text-base font-bold">
            Productos
          </h2>
          <p className="mt-0.5 max-w-xl text-[11px] leading-4 text-muted">
            Solo lo publicado. Ver una ficha no crea pedido ni cambia el precio.
          </p>
        </div>
        <p className="text-sm font-semibold text-muted tabular-nums">
          {visible.length} de {products.length}
        </p>
      </div>

      <div className="elevate-1 rounded-[18px] border border-line bg-card p-3">
        <label className="block">
          <span className="sr-only">Buscar producto</span>
          <input
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por nombre o SKU"
            title="Buscar no cambia los precios publicados ni crea un pedido."
            className="h-10 w-full rounded-[12px] border border-line bg-canvas px-3 text-sm transition-[border-color,box-shadow] focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.14)] focus:outline-none"
          />
        </label>
        {categories.length > 0 ? (
          <div
            className="mt-2.5 flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="radiogroup"
            aria-label="Filtrar por categoría"
          >
            <StoreHomeCategoryChip label="Todas" count={products.length} selected={category === "todas"} onSelect={() => setCategory("todas")} />
            {categories.map(([key, label]) => (
              <StoreHomeCategoryChip
                key={key}
                label={label}
                count={products.filter((product) => product.category.trim().toLocaleLowerCase("es") === key).length}
                selected={category === key}
                onSelect={() => setCategory(key)}
              />
            ))}
            {hasUncategorized ? (
              <StoreHomeCategoryChip
                label="Sin categoría"
                count={products.filter((product) => !product.category.trim()).length}
                selected={category === "sin"}
                onSelect={() => setCategory("sin")}
              />
            ) : null}
          </div>
        ) : null}
      </div>

      {visible.length === 0 ? (
        <div className="elevate-1 mt-3 rounded-[18px] border border-dashed border-line bg-card/80 px-4 py-8 text-center">
          <p className="store-display text-base font-bold tracking-tight">Nada por aquí</p>
          <p className="mt-1 text-sm leading-5 text-muted">{storeEmptyMessage(products.length, category, query)}</p>
          {products.length > 0 && (category !== "todas" || query.trim()) ? (
            <button
              type="button"
              title="Verlos no cambia los precios publicados ni crea un pedido."
              className="mt-4 inline-flex h-10 items-center justify-center rounded-[12px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft"
              onClick={() => {
                setCategory("todas");
                setQuery("");
              }}
            >
              Ver todos los productos
            </button>
          ) : null}
        </div>
      ) : (
        <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-2 xl:grid-cols-3">
          {visible.map((product, index) => (
            <li
              key={product.id}
              className="store-card group elevate-1 overflow-hidden rounded-[18px] border border-line bg-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_18px_36px_-20px_rgb(23_26_40/0.35)]"
              style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
            >
              {product.images.length > 1 ? (
                <PhotoCarousel
                  slides={product.images.map((image, imageIndex) => ({
                    key: image.id,
                    src: `/tienda/imagen/${product.sku}?m=${image.id}`,
                    alt: imageIndex === 0 ? product.title : "",
                  }))}
                  label={`Fotos de ${product.title}`}
                  frameClassName="h-36 w-full bg-subtle sm:h-40"
                  roundedClassName="rounded-none"
                  compact
                  openLabel={`Ver ${product.title}`}
                  openTitle="Abrirla no cambia el precio publicado ni crea un pedido."
                  onOpen={() => router.push(`/tienda/producto/${product.sku}`)}
                />
              ) : null}
              <Link href={`/tienda/producto/${product.sku}`} title="Abrirla no cambia el precio publicado ni crea un pedido." className="block">
                {product.images.length <= 1 && product.hasImage ? (
                  <CatalogPhoto
                    sku={product.sku}
                    alt={product.title}
                    frameClassName="h-36 bg-subtle sm:h-40"
                    imgClassName="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] sm:h-40"
                    note=""
                  />
                ) : null}
                {!product.hasImage && product.images.length === 0 ? (
                  <div className="grid h-36 place-items-center bg-gradient-to-br from-subtle to-accent-tint/40 px-3 text-center sm:h-40">
                    <span>
                      <span className="store-display block text-sm font-bold text-muted">Sin foto</span>
                      <span className="mt-1 block text-[11px] leading-4 text-muted">El precio publicado no cambia.</span>
                    </span>
                  </div>
                ) : null}
                <div className="flex flex-col gap-1.5 p-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p
                      className={cx(
                        "inline-flex rounded-[8px] px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase",
                        product.available ? "bg-accent-tint text-accent-strong" : "bg-coral-tint text-coral-strong",
                      )}
                    >
                      {product.available ? "Disponible" : "No disponible"}
                    </p>
                    {product.category ? (
                      <span className="truncate text-[11px] font-semibold text-muted">{product.category}</span>
                    ) : null}
                  </div>
                  <h3 className="store-display line-clamp-2 text-[15px] leading-5 font-bold tracking-tight">{product.title}</h3>
                  {product.sizeKind && product.variants.length > 0 ? (
                    <p className="line-clamp-1 text-xs text-muted">
                      {product.sizeKind === "tamano" ? "Tamaños" : "Tallas"}: {product.variants.join(", ")}
                    </p>
                  ) : null}
                  <div className="mt-auto flex items-end justify-between gap-2 pt-1">
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Precio</p>
                      <p className="text-lg font-extrabold tracking-tight tabular-nums">{formatCop(product.price)}</p>
                    </div>
                    <span className="inline-flex h-9 shrink-0 items-center rounded-[10px] bg-primary px-3 text-xs font-semibold text-on-dark transition-colors group-hover:bg-primary-soft">
                      Ver
                    </span>
                  </div>
                  <p className="text-[11px] leading-4 text-muted">Pagas al recibir · Envío aparte</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}