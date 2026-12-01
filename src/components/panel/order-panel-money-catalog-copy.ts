export function catalogCostFormHelp({
  canManageOrderMoney,
  canSave,
  mixed,
  replacing,
}: {
  canManageOrderMoney: boolean;
  canSave: boolean;
  mixed: boolean;
  replacing: boolean;
}) {
  if (!canManageOrderMoney) {
    return "Solo el propietario copia estas cifras. El total guardado no cambia.";
  }
  if (!canSave) return "Sin las cifras de la ficha el botón queda bloqueado.";
  if (mixed) {
    return "Copia lo que falta y reemplaza lo que ya no coincide. El precio y el total guardado no cambian.";
  }
  if (replacing) {
    return "Copia el costo de hoy a este pedido. El precio y el total guardado no cambian.";
  }
  return "Copia el costo, el envío y las comisiones de la ficha a este pedido. El total guardado no cambia.";
}
