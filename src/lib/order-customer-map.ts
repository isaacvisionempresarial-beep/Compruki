/** Enlaces y mapeo a vista pública del comprador. */
export function whatsAppHref(phone: string, text: string) {
  if (!/^3\d{9}$/.test(phone)) return null;
  return `https://wa.me/57${phone}?text=${encodeURIComponent(text)}`; }

/** Texto manual wa.me del comprador hacia la tienda (Compruki no envía). */
export function orderWhatsAppText(orderNumber: string, storeName: string) {
  const name = storeName.trim() || "la tienda";
  return `Hola. Escribo por mi pedido ${orderNumber} en ${name}.`; }

export { toCustomerOrder } from "@/lib/order-customer-map-order";
