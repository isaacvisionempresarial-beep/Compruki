export type DeliveryLocationAddressFieldsProps = {
  orderId: string;
  address: string;
  reference: string;
  setAddress: (value: string) => void;
  setReference: (value: string) => void;
  providerRef?: string;
};