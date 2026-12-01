const FACTS = [
  ["Envío", "No incluido. Se acuerda con la dirección. Sin fecha prometida. No se cobra aquí."],
  ["Pago", "Pagas al recibir el precio publicado. Nadie cobra aquí. El pedido queda pendiente de confirmación."],
  ["Cambios", "Se acuerdan con la tienda. No se inventa una política aquí. No cambia el precio publicado ni crea un pedido."],
  ["Seguimiento", "Consulta el pedido con número y celular. Sin guía ni fecha prometida en esta ficha."],
];
export function ProductBeforeOrderFacts() {
  return (
    <dl className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {FACTS.map(([label, value]) => (
        <div key={label} className="rounded-[14px] border border-line bg-card px-3 py-2"><dt className="text-sm font-bold text-ink">{label}</dt>
          <dd className="mt-0.5 text-xs leading-5 text-muted">{value}</dd></div>
      ))}
    </dl>
  );
}
