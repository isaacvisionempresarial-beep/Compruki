/** Textos de las colas de costo (propietario vs. solo lectura). */
export function moneyCostCopy(canManageOrderMoney: boolean) {
  return {
    costHint: canManageOrderMoney
      ? "Sin costo, envío o comisiones de la ficha. Si otra cifra ya no coincide, la misma copia la reemplaza. Si ya está cobrado, falta para la utilidad realizada. Copiarlas no cambia el total guardado."
      : "Sin costo, envío o comisiones de la ficha. Si otra cifra ya no coincide, la misma copia del propietario la reemplaza. El total guardado no cambia.",
    costCta: canManageOrderMoney ? "Copiar costo" : "Ver pedido",
    ownerWarning: "Falta el costo en el pedido. Lo copia el propietario. El total guardado no cambia.",
    todayHint: canManageOrderMoney
      ? "El pedido conserva el costo guardado. El botón del pedido copia las cifras de hoy. No cambia el precio ni el total guardado."
      : "El pedido conserva el costo guardado. Lo copia el propietario. No cambia el precio ni el total guardado.",
    todayCta: canManageOrderMoney ? "Usar las cifras de hoy" : "Ver pedido",
    todayTail: canManageOrderMoney ? "El botón del pedido copia esas cifras. Esta lista no las guarda." : "Lo copia el propietario.",
  };
}
