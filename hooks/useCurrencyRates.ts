"use client";

import useSWR from "swr";
import { ExchangeRates } from "@/types/currency";
import { REFRESH_INTERVAL } from "@/lib/constants";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useCurrencyRates(base: string = "USD") {
  const { data, error, isLoading, mutate } = useSWR<ExchangeRates>(
    `/api/rates?base=${base}`,
    fetcher,
    {
      refreshInterval: REFRESH_INTERVAL,
      revalidateOnFocus: true,
      dedupingInterval: 10000,
    }
  );

  return {
    rates: data,
    isLoading,
    isError: error,
    refresh: mutate,
  };
}

export function useHistoricalRates(
  days: number = 30,
  symbols: string[] = ["EUR", "GBP", "JPY"],
  base: string = "USD"
) {
  const symbolsStr = symbols.join(",");
  
  const { data, error, isLoading } = useSWR(
    `/api/historical?days=${days}&symbols=${symbolsStr}&base=${base}`,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    data,
    isLoading,
    isError: error,
  };
}
