"use client";

import { useMemo, useState } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { readCampaignSkus } from "@/lib/campaign";
import { variantFits } from "@/lib/catalog";
import { citiesForDepartment } from "@/lib/colombia-places";
import { useCart } from "@/components/store/cart-state";
import { customerDeliveryPreviewText, normalizePhone, orderTotal, validateCheckout } from "@/lib/store-order";
export function useCheckoutScreen(
  products: PublicProduct[],
  defaults?: { customerName?: string; phone?: string },
) {
  const cart = useCart();
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [campaignSkus] = useState(() => readCampaignSkus());
  const [customerName, setCustomerName] = useState(defaults?.customerName ?? "");
  const [phone, setPhone] = useState(defaults?.phone ?? "");
  const [documentId, setDocumentId] = useState("");
  const [city, setCity] = useState("");
  const [department, setDepartment] = useState("");
  const [address, setAddress] = useState("");
  const [reference, setReference] = useState("");
  const [accepted, setAccepted] = useState(false);
  const cities = useMemo(() => citiesForDepartment(department), [department]);
  const rows = cart.lines.map((line) => ({
    line,
    product: products.find((item) => item.sku === line.sku) ?? null,
  }));
  const payable = rows.filter(
    (row) => row.product?.available && variantFits(row.product.variants, row.line.variant),
  );
  const total = orderTotal(payable.map((row) => ({ unitPrice: row.product?.price ?? 0, quantity: row.line.quantity })));
  const payload = payable.map((row) => ({ sku: row.line.sku, quantity: row.line.quantity, variant: row.line.variant }));
  const blocked = rows.some((row) => !payable.includes(row));
  const checkoutError = validateCheckout({
    idempotencyKey,
    customerName,
    phone,
    document: documentId,
    city,
    department,
    address,
    reference,
    accepted,
    lines: payload,
  });
  const canConfirm = !checkoutError;
  const handoff = canConfirm
    ? customerDeliveryPreviewText({
        number: "sin número",
        customerName: customerName.trim(),
        phone: normalizePhone(phone),
        document: documentId.trim() || undefined,
        department: department.trim().replace(/\s+/g, " "),
        city: city.trim(),
        address: address.trim(),
        reference: reference.trim(),
        lines: payable.map(({ line, product }) => ({
          sku: line.sku,
          title: product?.title ?? line.sku,
          variant: line.variant,
          sizeKind: line.sizeKind ?? product?.sizeKind ?? undefined,
          unitPrice: product?.price ?? 0,
          quantity: line.quantity,
        })),
        total,
      })
    : null;

  return {
    cart,
    idempotencyKey,
    campaignSkus,
    customerName,
    setCustomerName,
    phone,
    setPhone,
    documentId,
    setDocumentId,
    city,
    setCity,
    department,
    setDepartment,
    address,
    setAddress,
    reference,
    setReference,
    accepted,
    setAccepted,
    cities,
    payable,
    total,
    payload,
    blocked,
    canConfirm,
    handoff,
  };
}