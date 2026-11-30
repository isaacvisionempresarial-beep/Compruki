export function ProductBuyBoxTrust() {
  return (
    <div className="mt-2 border-t border-line pt-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">En esta compra</p>
      <ul className="mt-2 space-y-2 text-sm leading-5">
        <li>
          <span className="font-semibold">Pagas al recibir</span>
          <span className="mt-0.5 block text-xs text-muted">Es el precio publicado. Nadie cobra aquí. El envío se acuerda aparte.</span>
        </li>
        <li>
          <span className="font-semibold">Información clara</span>
          <span className="mt-0.5 block text-xs text-muted">Solo lo escrito en esta ficha.</span>
        </li>
      </ul>
    </div>
  );
}