export function ProductGalleryNote({ count }: { count: number }) {
  return (
    <p className="mt-3 flex items-center gap-2 text-[11px] text-muted">
      <span aria-hidden="true">▣</span>
      {count > 1 ? "Fotos del catálogo, completas. Las flechas las pasan en el mismo espacio. Verlas no cambia el precio publicado ni crea un pedido."
        : count === 1 ? "Foto del catálogo, completa. Amplía para verla mejor. Verla no cambia el precio publicado ni crea un pedido."
          : "Cuando haya foto revisada, aparece aquí."}
    </p>
  );
}
