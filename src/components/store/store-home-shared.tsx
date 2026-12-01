import { cx } from "@/lib/cx";

export const HOW_STEPS = [
  { step: "1", title: "Elige", text: "Entra a la ficha, elige talla o tamaño y agrega al carrito." },
  { step: "2", title: "Confirma", text: "Dejas tus datos. El pedido queda pendiente. Nadie cobra aquí." },
  { step: "3", title: "Recibe", text: "Pagas al recibir. Consulta con el número y tu celular." },
] as const;

export function storeEmptyMessage(total: number, category: string, query: string) {
  if (total === 0) return "Todavía no hay productos publicados. No cobra. La tienda solo muestra lo que el comercio ya revisó.";
  if (query.trim()) return "Ningún producto publicado coincide con esa búsqueda. Los precios no cambian y no se crea un pedido.";
  if (category !== "todas") return "No hay productos publicados en esta categoría. Los precios no cambian.";
  return "Ningún producto publicado coincide con el filtro. Los precios no cambian.";
}

type ChipProps = { label: string; count: number; selected: boolean; onSelect: () => void };

export function StoreHomeCategoryChip({ label, count, selected, onSelect }: ChipProps) {
  return (
    <button
      type="button" role="radio" aria-checked={selected}
      title="Filtrar no cambia los precios publicados ni crea un pedido."
      className={cx(
        "min-h-8 shrink-0 rounded-[10px] px-2.5 text-sm font-semibold transition-[background-color,color,border-color]",
        selected ? "bg-primary text-on-dark" : "border border-line bg-canvas text-muted hover:bg-subtle hover:text-ink",
      )}
      onClick={onSelect}
    >
      {label}
      <span className="ml-1 tabular-nums opacity-80">{count}</span>
    </button>
  );
}
