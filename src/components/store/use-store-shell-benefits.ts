"use client";

import { useEffect, useState } from "react";

export function useStoreShellBenefits() {
  const [showBenefits, setShowBenefits] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setShowBenefits(root.dataset.fichaBeneficios === "1");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-ficha-beneficios"] });
    return () => observer.disconnect();
  }, []);

  return showBenefits;
}
