"use client";

import type { StoreIdentityFormFieldsProps } from "@/components/panel/store-identity-form-fields-props";

export function StoreIdentityFormFieldsName({ identity }: Pick<StoreIdentityFormFieldsProps, "identity">) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold">Nombre de la tienda</span>
      <input
        name="name"
        required
        maxLength={80}
        defaultValue={identity.name}
        className="h-10 w-full rounded-[10px] border border-line bg-canvas px-3 text-sm focus:border-accent focus:outline-none"
      />
    </label>
  );
}
