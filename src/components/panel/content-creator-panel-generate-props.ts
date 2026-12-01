export type ContentCreatorGenerateFormProps = {
  products: Array<{ sku: string; title: string }>;
  selectedSku: string;
  preserveQuery?: string;
  preserveCategory?: string;
  enabled: boolean;
};