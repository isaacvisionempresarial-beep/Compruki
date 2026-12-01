"use client";

import { StoreIdentityFormFieldsStatus } from "@/components/panel/store-identity-form-fields-status";
import { StoreIdentityFormFieldsName } from "@/components/panel/store-identity-form-fields-name";
import { StoreIdentityFormFieldsContact } from "@/components/panel/store-identity-form-fields-contact";
import type { StoreIdentityFormFieldsProps } from "@/components/panel/store-identity-form-fields-props";

export function StoreIdentityFormFields({ identity, state, pending }: StoreIdentityFormFieldsProps) {
  return (
    <>
      <StoreIdentityFormFieldsName identity={identity} />
      <StoreIdentityFormFieldsContact identity={identity} />
      <StoreIdentityFormFieldsStatus identity={identity} state={state} pending={pending} />
    </>
  );
}
