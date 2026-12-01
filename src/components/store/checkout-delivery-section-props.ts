export type CheckoutDeliverySectionProps = {
  customerName: string;
  setCustomerName: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
  documentId: string;
  setDocumentId: (value: string) => void;
  department: string;
  setDepartment: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  address: string;
  setAddress: (value: string) => void;
  reference: string;
  setReference: (value: string) => void;
  cities: readonly string[];
};
