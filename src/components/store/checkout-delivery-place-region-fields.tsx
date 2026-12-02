import { CheckoutDeliveryPlaceCityField } from "@/components/store/checkout-delivery-place-city-field";
import { CheckoutDeliveryPlaceDepartment } from "@/components/store/checkout-delivery-place-department";
export function CheckoutDeliveryPlaceRegionFields({ department, setDepartment, city, setCity, cities }: { department: string; setDepartment: (value: string) => void; city: string; setCity: (value: string) => void; cities: readonly string[] }) {
  return (
    <>
      <CheckoutDeliveryPlaceDepartment department={department} setDepartment={setDepartment} setCity={setCity} />
      <CheckoutDeliveryPlaceCityField department={department} city={city} setCity={setCity} cities={cities} />
    </>
  ); }
