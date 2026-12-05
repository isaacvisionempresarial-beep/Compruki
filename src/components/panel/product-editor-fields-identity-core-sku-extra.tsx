"use client";
import { Field, inputClass } from "@/components/panel/product-editor-shared";
import type { ProductEditorFieldsIdentityCoreSkuProps as Props } from "@/components/panel/product-editor-fields-identity-core-sku-props";

export function ProductEditorFieldsIdentityCoreSkuExtra({
  externalRef,
  setExternalRef,
  dropiShipGroupId,
  setDropiShipGroupId,
  dropiShipGroupLabel,
  setDropiShipGroupLabel,
  category,
  setCategory,
}: Pick<
  Props,
  | "externalRef"
  | "setExternalRef"
  | "dropiShipGroupId"
  | "setDropiShipGroupId"
  | "dropiShipGroupLabel"
  | "setDropiShipGroupLabel"
  | "category"
  | "setCategory"
>) {
  return (
    <>
      <Field label="Categoría" htmlFor="category">
        <input
          id="category"
          name="category"
          value={category}
          maxLength={40}
          className={inputClass}
          onChange={(event) => setCategory(event.target.value)}
        />
      </Field>
      <Field label="Ref. proveedor" htmlFor="externalRef">
        <input
          id="externalRef"
          name="externalRef"
          value={externalRef}
          className={inputClass}
          onChange={(event) => setExternalRef(event.target.value)}
        />
      </Field>
      <Field
        label="Grupo envío Dropi"
        htmlFor="dropiShipGroupId"
        hint="Mismo código = mismo distribuidor y un solo envío. Vacío = no se agrupa."
      >
        <input
          id="dropiShipGroupId"
          name="dropiShipGroupId"
          value={dropiShipGroupId}
          maxLength={60}
          placeholder="ej. DROP-TIENDA-01"
          className={inputClass}
          onChange={(event) => setDropiShipGroupId(event.target.value)}
        />
      </Field>
      <Field label="Nombre distribuidor" htmlFor="dropiShipGroupLabel" hint="Opcional, para el carrito.">
        <input
          id="dropiShipGroupLabel"
          name="dropiShipGroupLabel"
          value={dropiShipGroupLabel}
          maxLength={80}
          placeholder="ej. Bodega Norte"
          className={inputClass}
          onChange={(event) => setDropiShipGroupLabel(event.target.value)}
        />
      </Field>
    </>
  );
}
