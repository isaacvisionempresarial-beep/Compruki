export type DeliveryFieldsProps = {
  orderId: string; name: string; phone: string; documentId: string;
  department: string;
  city: string;
  address: string;
  reference: string;
  departments: string[];
  cities: string[];
  setName: (value: string) => void;
  setPhone: (value: string) => void;
  setDocumentId: (value: string) => void;
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
  setAddress: (value: string) => void;
  setReference: (value: string) => void;
  providerRef?: string;
};
