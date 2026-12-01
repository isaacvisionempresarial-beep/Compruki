export type DeliveryLocationRegionFieldsProps = {
  orderId: string;
  department: string;
  city: string;
  departments: string[];
  cities: string[];
  setDepartment: (value: string) => void;
  setCity: (value: string) => void;
};