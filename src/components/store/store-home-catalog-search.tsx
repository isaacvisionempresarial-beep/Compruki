export function StoreHomeCatalogSearch({ query, setQuery }: { query: string; setQuery: (value: string) => void }) {
  return (
    <label className="block">
      <span className="sr-only">Buscar producto</span>
      <input type="search" enterKeyHint="search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por nombre o SKU"
        title="Buscar no cambia los precios publicados ni crea un pedido."
        className="h-10 w-full rounded-[12px] border border-line bg-canvas px-3 text-sm transition-[border-color,box-shadow] focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.14)] focus:outline-none" />
    </label>
  ); }
