"use client";

import { useEffect } from "react";
import { rememberCampaignSku } from "@/lib/campaign";

export function useProductScreenCampaign(fromCampaign: boolean, sku: string) {
  useEffect(() => {
    if (fromCampaign) rememberCampaignSku(sku);
  }, [fromCampaign, sku]);
}

export function useProductScreenBeneficiosFlag(piecesLength: number) {
  useEffect(() => {
    const root = document.documentElement;
    if (piecesLength > 0) root.dataset.fichaBeneficios = "1";
    else delete root.dataset.fichaBeneficios;
    return () => {
      delete root.dataset.fichaBeneficios;
    };
  }, [piecesLength]);
}
