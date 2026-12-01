export function shippingFreightHint(canManageOrderMoney: boolean, withoutCost: boolean) {
  if (!canManageOrderMoney) {
    return "Lo anota el propietario. El margen estimado no cambia. El total guardado no cambia.";
  }
  return withoutCost
    ? "Ya está cobrado. Sin el costo del producto, este flete no entra en la utilidad realizada. El margen estimado no cambia. Sin un cambio válido el botón queda bloqueado. El total guardado no cambia."
    : "Vacío: la utilidad usa el flete estimado. El margen estimado no cambia. Sin un cambio válido el botón queda bloqueado. El total guardado no cambia.";
}

export function collectionFreightHint(canManageOrderMoney: boolean, withoutCost: boolean) {
  if (!canManageOrderMoney) {
    return "Lo anota el propietario. El margen estimado no cambia. El total guardado no cambia.";
  }
  return withoutCost
    ? "Ya está cobrado. Sin el costo del producto, este recaudo no entra en la utilidad realizada. El margen estimado no cambia. El total guardado no cambia."
    : "Lo cobrado por recaudar el contraentrega. Reemplaza las comisiones estimadas en la utilidad. Vacío: siguen las estimadas. El margen estimado no cambia. El total guardado no cambia.";
}

export function returnFreightHint(
  canManageOrderMoney: boolean,
  canSaveReturn: boolean,
  returnReady: boolean,
) {
  if (!canManageOrderMoney) {
    return "Lo anota el propietario. Vacío no resta. El total guardado no cambia.";
  }
  if (canSaveReturn) return "Es un gasto. Resta de la utilidad realizada. El total guardado no cambia.";
  if (returnReady) {
    return "Es el mismo valor ya anotado: el botón queda bloqueado hasta que lo cambies. El total guardado no cambia.";
  }
  return "Vacío no resta nada y no queda decidido: el botón queda bloqueado. Si no hubo flete, anota 0. El total guardado no cambia.";
}
