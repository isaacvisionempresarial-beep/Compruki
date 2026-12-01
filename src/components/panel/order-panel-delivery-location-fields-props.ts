export type DeliveryLocationFieldsProps = {
  orderId: string;
  department: string;
  city: string;
  address: string;
  reference: string;
  departments: string[];
  cities: string[];
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
  setAddress: (value: string) => void;
  setReference: (value: string) => void;
  providerRef?: string;
};