"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getCurrencyByCountryCode, getSymbolByCurrencyCode } from "../lib/countryToCurrency";

interface CurrencyContextType {
  currency: string;
  symbol: string;
  rate: number;
  formatPrice: (price: string | number) => string;
  convertPrice: (price: string | number) => number;
  setCurrency: (currencyCode: string) => void;
}

const convertPrice = (price: string | number): number => {
  if (typeof price === "number") return price;
  return parseFloat(String(price).replace(/[^\d.]/g, "")) || 0;
};

const nigerianCurrency: CurrencyContextType = {
  currency: "NGN",
  symbol: "₦",
  rate: 1,
  formatPrice: (price) => `₦${convertPrice(price).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`,
  convertPrice,
  setCurrency: () => undefined,
};

const CurrencyContext = createContext<CurrencyContextType>(nigerianCurrency);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyCode] = useState("NGN");
  const [symbol, setSymbol] = useState("₦");
  const [rate, setRate] = useState(1);

  useEffect(() => {
    const savedCurrency = window.localStorage.getItem("pappyneedles-currency");
    if (savedCurrency) {
      setCurrencyCode(savedCurrency);
      setSymbol(getSymbolByCurrencyCode(savedCurrency));
      return;
    }

    fetch("/api/location")
      .then((response) => response.json())
      .then((data: { country?: string | null }) => {
        const countryCode =
          data.country ||
          navigator.language?.split("-")[1]?.toUpperCase() ||
          "NG";
        const detected = getCurrencyByCountryCode(countryCode);
        setCurrencyCode(detected.code);
        setSymbol(detected.symbol);
      })
      .catch(() => {
        setCurrencyCode("NGN");
        setSymbol("₦");
      });
  }, []);

  useEffect(() => {
    fetch(`/api/exchange-rates?to=${encodeURIComponent(currency)}`)
      .then((response) => response.json())
      .then((data: { conversion_rate?: number }) => {
        const nextRate = Number(data.conversion_rate);
        setRate(Number.isFinite(nextRate) && nextRate > 0 ? nextRate : 1);
      })
      .catch(() => setRate(1));
  }, [currency]);

  const setCurrency = (currencyCode: string) => {
    const code = currencyCode.toUpperCase();
    setCurrencyCode(code);
    setSymbol(getSymbolByCurrencyCode(code));
    window.localStorage.setItem("pappyneedles-currency", code);
  };

  const value = useMemo<CurrencyContextType>(() => {
    const convert = (price: string | number) => convertPrice(price) * rate;
    return {
      currency,
      symbol,
      rate,
      convertPrice: convert,
      formatPrice: (price) => {
        const amount = convert(price);
        const locale = currency === "NGN" ? "en-NG" : "en-GB";
        return `${symbol}${amount.toLocaleString(locale, {
          minimumFractionDigits: 0,
          maximumFractionDigits: currency === "JPY" || currency === "KRW" ? 0 : 2,
        })}`;
      },
      setCurrency,
    };
  }, [currency, symbol, rate]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
