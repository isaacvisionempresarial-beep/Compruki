"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { orderFocusHref } from "@/lib/store-order";

export function useOrdersScreenHashFocus() {
  const router = useRouter();

  useEffect(() => {
    function focusFromHash() {
      const prefix = "pedido-";
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash.startsWith(prefix)) return;
      const number = decodeURIComponent(hash.slice(prefix.length));
      router.replace(orderFocusHref(number));
    }
    focusFromHash();
    window.addEventListener("hashchange", focusFromHash);
    return () => window.removeEventListener("hashchange", focusFromHash);
  }, [router]);
}