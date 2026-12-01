export function ProductGalleryVideo({ sku }: { sku: string }) {
  return (
    <>
      <video controls preload="metadata" title="Verlo no cambia el precio publicado ni crea un pedido." className="max-h-[70vh] w-full rounded-[14px] bg-subtle" src={`/tienda/video/${sku}`}>Tu navegador no reproduce este video.</video>
      <p className="text-xs leading-5 text-muted">Verlo no cambia el precio publicado ni crea un pedido.</p>
    </>
  );
}
