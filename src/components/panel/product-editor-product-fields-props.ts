import type { Dispatch, SetStateAction } from "react";

export type ProductEditorProductFieldsProps = {
  title: string;
  setTitle: Dispatch<SetStateAction<string>>;
  description: string;
  setDescription: Dispatch<SetStateAction<string>>;
  highlights: string;
  setHighlights: Dispatch<SetStateAction<string>>;
  answers: string;
  setAnswers: Dispatch<SetStateAction<string>>;
  sku: string;
  setSku: Dispatch<SetStateAction<string>>;
  externalRef: string;
  setExternalRef: Dispatch<SetStateAction<string>>;
  category: string;
  setCategory: Dispatch<SetStateAction<string>>;
  variantsText: string;
  setVariantsText: Dispatch<SetStateAction<string>>;
  sizeKind: string;
  setSizeKind: Dispatch<SetStateAction<string>>;
  canManageCommerce: boolean;
};
