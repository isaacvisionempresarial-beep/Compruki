import { orderFocusHref } from "@/lib/store-order";

export function focusOrderFromHash(replace: (href: string) => void) {
  const prefix = "pedido-";
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash.startsWith(prefix)) return;
  const number = decodeURIComponent(hash.slice(prefix.length));
  replace(orderFocusHref(number));
}
