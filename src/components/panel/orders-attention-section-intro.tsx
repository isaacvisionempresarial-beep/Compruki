export function OrdersAttentionSectionIntro({ canManageOrderMoney }: { canManageOrderMoney: boolean }) {
  return (
    <p className="mt-0.5 text-xs leading-5 text-muted">
      Cada pedido sale una sola vez, en su siguiente paso. Ábrelo para completar el dato o la herramienta.
      {canManageOrderMoney
        ? " Ahí se confirma, se anota la entrega, el despacho y el cobro."
        : " Si puedes hacer algo, ese es el paso. El flete, el costo y el cobro quedan después y los guarda el propietario."}
    </p>
  );
}