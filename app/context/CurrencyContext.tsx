"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type SupportedCurrency = "NGN" | "USD" | "GBP";

export interface CurrencyOption {
  code: SupportedCurrency;
  symbol: string;
  label: string;
  flag: string;
}

export const SUPPORTED_CURRENCIES: CurrencyOption[] = [
  { code: "NGN", symbol: "₦", label: "Nigerian Naira", flag: "🇳🇬" },
  { code: "USD", symbol: "$", label: "US Dollar", flag: "🇺🇸" },
  { code: "GBP", symbol: "£", label: "UK Pound", flag: "🇬🇧" },
];

interface CurrencyContextType {
  currency: SupportedCurrency;
  symbol: string;
  rate: number;
  isLoadingRate: boolean;
  setCurrency: (code: SupportedCurrency) => Promise<void>;
  formatPrice: (price: string | number) => string;
  convertPrice: (price: string | number) => number;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: "NGN",
  symbol: "₦",
  rate: 1,
  isLoadingRate: false,
  setCurrency: async () => {},
  formatPrice: (p) => (typeof p === "number" ? `₦${p.toFixed(2)}` : String(p)),
  convertPrice: (p) => (typeof p === "number" ? p : parseFloat(String(p).replace(/[^\d.]/g, "")) || 0),
});

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<SupportedCurrency>("NGN");
  const [symbol, setSymbol] = useState<string>("₦");
  const [rate, setRate] = useState<number>(1);
  const [isLoadingRate, setIsLoadingRate] = useState<boolean>(false);
  const [ratesCache, setRatesCache] = useState<Record<string, number>>({ NGN: 1 });

  const fetchRateFor = useCallback(async (curr: SupportedCurrency): Promise<number> => {
    if (curr === "NGN") return 1;
    if (ratesCache[curr]) return ratesCache[curr];

    try {
      const res = await fetch(`/api/exchange-rates?to=${curr}`);
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.conversion_rate === "number" && data.conversion_rate > 0) {
          const fetchedRate = data.conversion_rate;
          setRatesCache((prev) => ({ ...prev, [curr]: fetchedRate }));
          return fetchedRate;
        }
      }
    } catch (err) {
      console.error(`Failed to fetch exchange rate for ${curr}:`, err);
    }
    return 1;
  }, [ratesCache]);

  const setCurrency = useCallback(async (newCurrency: SupportedCurrency) => {
    const config = SUPPORTED_CURRENCIES.find((c) => c.code === newCurrency);
    if (!config) return;

    setCurrencyState(newCurrency);
    setSymbol(config.symbol);

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("preferred_currency", newCurrency);
      } catch {}
    }

    if (newCurrency === "NGN") {
      setRate(1);
      return;
    }

    if (ratesCache[newCurrency]) {
      setRate(ratesCache[newCurrency]);
      return;
    }

    setIsLoadingRate(true);
    const newRate = await fetchRateFor(newCurrency);
    setRate(newRate);
    setIsLoadingRate(false);
  }, [ratesCache, fetchRateFor]);

  // Load saved preference from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("preferred_currency") as SupportedCurrency | null;
      if (saved && (saved === "NGN" || saved === "USD" || saved === "GBP")) {
        setCurrency(saved);
      }
    } catch {}
  }, [setCurrency]);

  const convertPrice = (price: string | number): number => {
    const numeric =
      typeof price === "number"
        ? price
        : parseFloat(String(price).replace(/[^\d.]/g, "")) || 0;
    return numeric * rate;
  };

  const formatPrice = (price: string | number): string => {
    const converted = convertPrice(price);
    const needsSpace = /^[A-Za-z]/.test(symbol);
    const prefix = needsSpace ? `${symbol} ` : symbol;
    return `${prefix}${converted.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        symbol,
        rate,
        isLoadingRate,
        setCurrency,
        formatPrice,
        convertPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

