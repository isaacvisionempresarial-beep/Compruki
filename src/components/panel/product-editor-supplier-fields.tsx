"use client";

import { Field, inputClass } from "@/components/panel/product-editor-shared";
import type { Dispatch, SetStateAction } from "react";

type Props = {
  warehouseCity: string;
  setWarehouseCity: Dispatch<SetStateAction<string>>;
  supplierContact: string;
  setSupplierContact: Dispatch<SetStateAction<string>>;
  stock: string;
  setStock: Dispatch<SetStateAction<string>>;
};

export function ProductEditorSupplierFields({
  warehouseCity,
  setWarehouseCity,
  supplierContact,
  setSupplierContact,
  stock,
  setStock,
}: Props) {
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2.5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
        Proveedor / bodega
      </p>
      <p className="mt-0.5 text-[12px] text-ink-muted">
        Datos manuales por ahora; luego se podrán sincronizar con Dropi.
      </p>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        <Field label="Ciudad de bodega" htmlFor="warehouseCity">
          <input
            id="warehouseCity"
            name="warehouseCity"
            value={warehouseCity}
            maxLength={80}
            placeholder="ej. Bogotá"
            className={inputClass}
            onChange={(event) => setWarehouseCity(event.target.value)}
          />
        </Field>
        <Field label="Contacto" htmlFor="supplierContact" hint="Tel, correo o nombre.">
          <input
            id="supplierContact"
            name="supplierContact"
            value={supplierContact}
            maxLength={120}
            placeholder="ej. 300 123 4567"
            className={inputClass}
            onChange={(event) => setSupplierContact(event.target.value)}
          />
        </Field>
        <Field
          label="Stock producto"
          htmlFor="stock"
          hint="0 = sin tope en tienda. Si pones 1 o más, limita la compra (máx. 5)."
        >
          <input
            id="stock"
            name="stock"
            type="number"
            inputMode="numeric"
            min={0}
            max={999999}
            step={1}
            value={stock}
            className={inputClass}
            onChange={(event) => setStock(event.target.value)}
          />
        </Field>
      </div>
    </div>
  );
}
