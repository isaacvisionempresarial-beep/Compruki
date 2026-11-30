"use client";

import { createContext, useContext } from "react";

const PanelQueryContext = createContext("");

export const PanelQueryProvider = PanelQueryContext.Provider;

export function usePanelQuery() {
  return useContext(PanelQueryContext);
}