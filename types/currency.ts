export interface ExchangeRates {
  base: string;
  rates: Record<string, number>;
  timestamp: number;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

export interface HistoricalRate {
  date: string;
  rate: number;
}

export interface HistoricalData {
  base: string;
  rates: Record<string, Record<string, number>>;
}

export interface ConversionResult {
  from: string;
  to: string;
  amount: number;
  result: number;
  rate: number;
  timestamp: number;
}
