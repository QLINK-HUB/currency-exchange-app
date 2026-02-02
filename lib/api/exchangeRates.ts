import { ExchangeRates, HistoricalData } from "@/types/currency";

const BASE_URL = "https://openexchangerates.org/api";

export class ExchangeRatesAPI {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async getLatestRates(base: string = "USD"): Promise<ExchangeRates> {
    const url = `${BASE_URL}/latest.json?app_id=${this.apiKey}&base=${base}`;
    
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch rates: ${response.statusText}`);
    }

    const data = await response.json();
    
    return {
      base: data.base,
      rates: data.rates,
      timestamp: data.timestamp * 1000, // Convert to milliseconds
    };
  }

  async getHistoricalRates(
    date: string,
    base: string = "USD"
  ): Promise<ExchangeRates> {
    const url = `${BASE_URL}/historical/${date}.json?app_id=${this.apiKey}&base=${base}`;
    
    const response = await fetch(url, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch historical rates: ${response.statusText}`);
    }

    const data = await response.json();
    
    return {
      base: data.base,
      rates: data.rates,
      timestamp: data.timestamp * 1000,
    };
  }

  async getHistoricalTimeSeries(
    startDate: string,
    endDate: string,
    symbols: string[],
    base: string = "USD"
  ): Promise<HistoricalData> {
    const url = `${BASE_URL}/time-series.json?app_id=${this.apiKey}&start=${startDate}&end=${endDate}&base=${base}&symbols=${symbols.join(",")}`;
    
    const response = await fetch(url, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch time series: ${response.statusText}`);
    }

    const data = await response.json();
    
    return {
      base: data.base,
      rates: data.rates,
    };
  }
}

// Singleton instance
let apiInstance: ExchangeRatesAPI | null = null;

export function getExchangeRatesAPI(): ExchangeRatesAPI {
  if (!apiInstance) {
    const apiKey = process.env.OPEN_EXCHANGE_RATES_API_KEY;
    
    if (!apiKey) {
      throw new Error("OPEN_EXCHANGE_RATES_API_KEY is not set");
    }
    
    apiInstance = new ExchangeRatesAPI(apiKey);
  }
  
  return apiInstance;
}

// Helper function to calculate cross rates
export function calculateCrossRate(
  rates: Record<string, number>,
  from: string,
  to: string
): number {
  // If from is USD, return the direct rate
  if (from === "USD") {
    return rates[to];
  }
  
  // If to is USD, return the inverse
  if (to === "USD") {
    return 1 / rates[from];
  }
  
  // For cross rates: from -> USD -> to
  return rates[to] / rates[from];
}

// Helper to convert amount
export function convertAmount(
  amount: number,
  rates: Record<string, number>,
  from: string,
  to: string
): number {
  const rate = calculateCrossRate(rates, from, to);
  return amount * rate;
}
