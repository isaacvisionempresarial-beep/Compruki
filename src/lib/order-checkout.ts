/** Identidad de pedido, checkout y datos de entrega. */
import { validSizeName } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";

export type CheckoutInput = {
  idempotencyKey: string;
  customerName: string;
  phone: string;
  document: string;
  city: string;
  department: string;
  address: string;
  reference: string;
  accepted: boolean;
  lines: Array<{ sku: string; quantity: number; variant?: string }>;
  campaignSkus?: string[];
};

export type DeliveryDraft = {
  customerName: string;
  phone: string;
  city: string;
  department: string;
  address: string;
  reference: string;
  document: string;
};

export function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("57")) return digits.slice(2);
  return digits;
}

export function normalizeOrderNumber(raw: string) {
  const compact = raw.trim().toUpperCase().replace(/[\s-]+/g, "");
  if (/^P\d{4,6}$/.test(compact)) return `P-${compact.slice(1)}`;
  if (/^\d{4,6}$/.test(compact)) return `P-${compact}`;
  return raw.trim().toUpperCase();
}

export const PENDING_PHONE_LIMIT = 3;

/** Acepta IDs cortos legacy (`ord_`+8) y los nuevos (`ord_`+32 hex). */
export function isStoreOrderId(value: string) {
  const id = value.trim();
  return /^ord_[0-9a-f]{8}$/i.test(id) || /^ord_[0-9a-f]{32}$/i.test(id);
}

/** Siguiente P- libre. Usa el mayor número ya usado, no la cantidad de filas. */
export function nextOrderNumber(numbers: string[]) {
  let max = 2000;
  for (const raw of numbers) {
    const match = /^P-(\d{4,6})$/.exec(normalizeOrderNumber(raw));
    if (!match) continue;
    const value = Number(match[1]);
    if (value > max && value < 1_000_000) max = value;
  }
  const next = max + 1;
  if (next > 999_999) return null;
  return `P-${next}`;
}

export function pendingPhoneIsFull(orders: Array<{ status: OrderStatus; phone: string }>, phone: string) {
  const normalized = normalizePhone(phone);
  if (!/^3\d{9}$/.test(normalized)) return false;
  const pending = orders.filter((order) => order.status === "pendiente_confirmacion" && order.phone === normalized).length;
  return pending >= PENDING_PHONE_LIMIT;
}

export function validateDocument(raw: string) {
  const value = raw.trim();
  if (!value) return { value: "", error: null as string | null };
  if (!/^\d{6,10}$/.test(value)) {
    return { value: null, error: "La cédula son entre 6 y 10 dígitos, sin puntos." };
  }
  return { value, error: null };
}

export function validateDepartment(raw: string, required: boolean) {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return required ? "Escribe el departamento." : null;
  if (value.length < 2 || value.length > 40) return "El departamento tiene entre 2 y 40 caracteres.";
  return null;
}

function validVariantName(variant: string) {
  const name = variant.trim();
  if (!name) return true;
  return validSizeName(name);
}

export function validateCheckout(input: CheckoutInput) {
  const name = input.customerName.trim();
  const phone = normalizePhone(input.phone);
  const city = input.city.trim();
  const address = input.address.trim();
  const reference = input.reference.trim();

  if (!/^[0-9a-f-]{36}$/i.test(input.idempotencyKey)) return "No se pudo identificar este intento de pedido. Recarga la página.";
  if (name.length < 3 || name.length > 80) return "Escribe el nombre de quien recibe, entre 3 y 80 caracteres.";
  if (!/^3\d{9}$/.test(phone)) return "Escribe un celular de Colombia, de 10 dígitos y que empiece por 3.";
  const document = validateDocument(input.document);
  if (document.error) return document.error;
  if (city.length < 2 || city.length > 60) return "Escribe la ciudad.";
  const departmentError = validateDepartment(input.department, true);
  if (departmentError) return departmentError;
  if (address.length < 8 || address.length > 160) return "Escribe la dirección donde se entrega el pedido.";
  if (reference.length > 120) return "La referencia es demasiado larga.";
  if (!input.accepted) return "Acepta las condiciones para dejar el pedido pendiente de confirmación.";
  if (input.lines.length === 0) return "El carrito está vacío.";
  if (input.lines.length > 20) return "El pedido tiene demasiados productos.";
  if (input.lines.some((line) => !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 5)) {
    return "Cada producto puede pedirse de 1 a 5 unidades.";
  }
  if (input.lines.some((line) => !validVariantName(line.variant ?? ""))) {
    return "Una talla o un tamaño del carrito no es válido.";
  }
  return null;
}

const REPEAT_WINDOW_MS = 30 * 60 * 1000;

function samePlace(value: string) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase("es");
}

function lineKey(lines: Array<{ sku: string; quantity: number; variant?: string }>) {
  return lines
    .map((line) => `${line.sku.trim().toUpperCase()}|${(line.variant ?? "").trim().toLocaleLowerCase("es")}|${line.quantity}`)
    .sort()
    .join(";");
}

/** Mismo celular, dirección y productos, todavía pendiente y dejado en la última media hora. */
export function pendingCheckoutMatch(
  order: {
    status: OrderStatus;
    phone: string;
    city: string;
    address: string;
    department?: string;
    lines: Array<{ sku: string; quantity: number; variant?: string }>;
    createdAt: string;
  },
  input: CheckoutInput,
  nowIso: string,
) {
  if (order.status !== "pendiente_confirmacion") return false;
  if (order.phone !== normalizePhone(input.phone)) return false;
  if (samePlace(order.city) !== samePlace(input.city)) return false;
  if (samePlace(order.department ?? "") !== samePlace(input.department)) return false;
  if (samePlace(order.address) !== samePlace(input.address)) return false;
  const incoming = lineKey(input.lines.map((line) => ({ sku: line.sku, quantity: line.quantity, variant: line.variant })));
  if (lineKey(order.lines) !== incoming) return false;
  const age = Date.parse(nowIso) - Date.parse(order.createdAt);
  return Number.isFinite(age) && age >= 0 && age <= REPEAT_WINDOW_MS;
}

export function validateDelivery(input: DeliveryDraft) {
  const customerName = input.customerName.trim();
  const phone = normalizePhone(input.phone);
  const city = input.city.trim();
  const address = input.address.trim();
  const reference = input.reference.trim();
  if (customerName.length < 3 || customerName.length > 80) {
    return { value: null, error: "Escribe el nombre de quien recibe, entre 3 y 80 caracteres." };
  }
  if (!/^3\d{9}$/.test(phone)) {
    return { value: null, error: "Escribe un celular de Colombia, de 10 dígitos y que empiece por 3." };
  }
  const document = validateDocument(input.document);
  if (document.error || document.value === null) return { value: null, error: document.error };
  if (city.length < 2 || city.length > 60) return { value: null, error: "Escribe la ciudad." };
  const departmentError = validateDepartment(input.department, false);
  if (departmentError) return { value: null, error: departmentError };
  if (address.length < 8 || address.length > 160) {
    return { value: null, error: "Escribe la dirección donde se entrega el pedido." };
  }
  if (reference.length > 120) return { value: null, error: "La referencia es demasiado larga." };
  return {
    value: {
      customerName,
      phone,
      city,
      department: input.department.trim().replace(/\s+/g, " "),
      address,
      reference,
      document: document.value,
    } satisfies DeliveryDraft,
    error: null as string | null,
  };
}
