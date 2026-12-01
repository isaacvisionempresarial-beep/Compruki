import type { Dispatch, SetStateAction } from "react";

export type ProductEditorFieldsIdentityCoreProps = {
  title: string;
  setTitle: Dispatch<SetStateAction<string>>;
  sku: string;
  setSku: Dispatch<SetStateAction<string>>;
  externalRef: string;
  setExternalRef: Dispatch<SetStateAction<string>>;
  category: string;
  setCategory: Dispatch<SetStateAction<string>>;
  canManageCommerce: boolean;
};