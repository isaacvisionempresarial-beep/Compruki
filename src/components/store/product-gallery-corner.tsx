export function ProductGalleryCorner({ available }: { available: boolean }) {
  return (
    <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-[10px] bg-card/90 px-3 py-2 text-[10px] font-extrabold tracking-[0.08em] text-muted uppercase backdrop-blur-sm">
      {available ? "Disponible para pedir" : "No se puede pedir ahora"}
    </div>
  );
}
