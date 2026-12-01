"use client";

import { moneyInput } from "@/components/panel/order-panel-shared";
import type { StoreOrder } from "@/lib/store-order";

export function FreightFormFields({
  order,
  showShipping,
  showCollection,
  showReturn,
  canManageOrderMoney,
  withoutCost,
  canSaveReturn,
  returnReady,
  shipping,
  setShipping,
  collection,
  setCollection,
  returning,
  setReturning,
}: {
  order: StoreOrder;
  showShipping: boolean;
  showCollection: boolean;
  showReturn: boolean;
  canManageOrderMoney: boolean;
  withoutCost: boolean;
  canSaveReturn: boolean;
  returnReady: boolean;
  shipping: string;
  setShipping: (value: string) => void;
  collection: string;
  setCollection: (value: string) => void;
  returning: string;
  setReturning: (value: string) => void;
}) {
  return (
    <>
      {showShipping ? (
        <label className="text-sm font-semibold" htmlFor={`flete-${order.id}`}>
          Flete real del envío
          <input
            id={`flete-${order.id}`}
            name="actualShipping"
            inputMode="numeric"
            value={shipping}
            readOnly={!canManageOrderMoney}
            onChange={(event) => setShipping(event.target.value)}
            className={moneyInput(canManageOrderMoney)}
          />
          <span className="mt-1 block font-normal leading-5 text-muted">
            {canManageOrderMoney
              ? withoutCost
                ? "Ya está cobrado. Sin el costo del producto, este flete no entra en la utilidad realizada. El margen estimado no cambia. Sin un cambio válido el botón queda bloqueado. El total guardado no cambia."
                : "Vacío: la utilidad usa el flete estimado. El margen estimado no cambia. Sin un cambio válido el botón queda bloqueado. El total guardado no cambia."
              : "Lo anota el propietario. El margen estimado no cambia. El total guardado no cambia."}
          </span>
        </label>
      ) : (
        <input type="hidden" name="actualShipping" value="" />
      )}
      {showCollection ? (
        <label className="text-sm font-semibold" htmlFor={`recaudo-${order.id}`}>
          Recaudo real
          <input
            id={`recaudo-${order.id}`}
            name="collectionCost"
            inputMode="numeric"
            value={collection}
            readOnly={!canManageOrderMoney}
            onChange={(event) => setCollection(event.target.value)}
            className={moneyInput(canManageOrderMoney)}
          />
          <span className="mt-1 block font-normal leading-5 text-muted">
            {canManageOrderMoney
              ? withoutCost
                ? "Ya está cobrado. Sin el costo del producto, este recaudo no entra en la utilidad realizada. El margen estimado no cambia. El total guardado no cambia."
                : "Lo cobrado por recaudar el contraentrega. Reemplaza las comisiones estimadas en la utilidad. Vacío: siguen las estimadas. El margen estimado no cambia. El total guardado no cambia."
              : "Lo anota el propietario. El margen estimado no cambia. El total guardado no cambia."}
          </span>
        </label>
      ) : null}
      {showReturn ? (
        <label className="text-sm font-semibold" htmlFor={`devolucion-${order.id}`}>
          Flete de la devolución
          <input
            id={`devolucion-${order.id}`}
            name="returnFreight"
            inputMode="numeric"
            value={returning}
            readOnly={!canManageOrderMoney}
            onChange={(event) => setReturning(event.target.value)}
            className={moneyInput(canManageOrderMoney)}
          />
          <span className="mt-1 block font-normal leading-5 text-muted">
            {canManageOrderMoney
              ? canSaveReturn
                ? "Es un gasto. Resta de la utilidad realizada. El total guardado no cambia."
                : returnReady
                  ? "Es el mismo valor ya anotado: el botón queda bloqueado hasta que lo cambies. El total guardado no cambia."
                  : "Vacío no resta nada y no queda decidido: el botón queda bloqueado. Si no hubo flete, anota 0. El total guardado no cambia."
              : "Lo anota el propietario. Vacío no resta. El total guardado no cambia."}
          </span>
        </label>
      ) : (
        <input type="hidden" name="returnFreight" value="" />
      )}
    </>
  );
}