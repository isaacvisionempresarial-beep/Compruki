import type { Dispatch, SetStateAction } from "react";

export type ProductEditorFieldsIdentityCoreSkuProps = {
  sku: string;
  setSku: Dispatch<SetStateAction<string>>;
  externalRef: string;
  setExternalRef: Dispatch<SetStateAction<string>>;
  category: string;
  setCategory: Dispatch<SetStateAction<string>>;
  canManageCommerce: boolean;
};