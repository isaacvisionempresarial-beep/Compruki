"use client";

import { DeliveryContactNameField } from "@/components/panel/order-panel-delivery-contact-name-field";
import { DeliveryContactPhoneField } from "@/components/panel/order-panel-delivery-contact-phone-field";

export function DeliveryContactNamePhoneFields({ orderId, name, phone, setName, setPhone }: { orderId: string; name: string; phone: string; setName: (value: string) => void; setPhone: (value: string) => void }) {
  return (
    <>
      <DeliveryContactNameField orderId={orderId} name={name} setName={setName} />
      <DeliveryContactPhoneField orderId={orderId} phone={phone} setPhone={setPhone} />
    </>
  );
}
