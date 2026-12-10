"use client";

import React, { createContext, useContext } from "react";

interface CurrencyContextType {
  currency: string;
  symbol: string;
  rate: number;
  formatPrice: (price: string | number) => string;
  convertPrice: (price: string | number) => number;
}

const convertPrice = (price: string | number): number => {
  if (typeof price === "number") return price;
  return parseFloat(String(price).replace(/[^\d.]/g, "")) || 0;
};

const formatPrice = (price: string | number): string =>
  `₦${convertPrice(price).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

const nigerianCurrency: CurrencyContextType = {
  currency: "NGN",
  symbol: "₦",
  rate: 1,
  formatPrice,
  convertPrice,
};

const CurrencyContext = createContext<CurrencyContextType>(nigerianCurrency);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  return (
    <CurrencyContext.Provider value={nigerianCurrency}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
