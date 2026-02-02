"use client";

import { useState } from "react";
import { useHistoricalRates } from "@/hooks/useCurrencyRates";
import { HistoricalChart } from "@/components/HistoricalChart";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { MAJOR_CURRENCIES } from "@/lib/constants";
import { AlertCircle, TrendingUp, TrendingDown } from "lucide-react";

type Period = 7 | 30 | 90;

export default function HistoryPage() {
  const [period, setPeriod] = useState<Period>(30);
  const [selectedCurrencies, setSelectedCurrencies] = useState<string[]>([
    "EUR",
    "GBP",
    "JPY",
  ]);

  const { data, isLoading, isError } = useHistoricalRates(
    period,
    selectedCurrencies,
    "USD"
  );

  const toggleCurrency = (code: string) => {
    if (selectedCurrencies.includes(code)) {
      if (selectedCurrencies.length > 1) {
        setSelectedCurrencies(selectedCurrencies.filter((c) => c !== code));
      }
    } else {
      if (selectedCurrencies.length < 6) {
        setSelectedCurrencies([...selectedCurrencies, code]);
      }
    }
  };

  const getStats = (currency: string) => {
    if (!data?.data || data.data.length === 0) return null;

    const values = data.data.map((d: any) => d[currency]).filter(Boolean);
    if (values.length === 0) return null;

    const current = values[values.length - 1];
    const previous = values[0];
    const change = ((current - previous) / previous) * 100;
    const high = Math.max(...values);
    const low = Math.min(...values);
    const avg = values.reduce((a: number, b: number) => a + b, 0) / values.length;

    return { current, change, high, low, avg };
  };

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <AlertCircle className="h-12 w-12 text-destructive" />
          <p className="text-lg text-destructive">Failed to load historical data</p>
          <p className="text-sm text-muted-foreground">
            Please check your API configuration
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Historical Rates</h1>
          <p className="text-muted-foreground">
            View exchange rate trends over time
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="text-sm font-medium mb-2 block">Time Period</label>
            <Tabs
              value={period.toString()}
              onValueChange={(v) => setPeriod(parseInt(v) as Period)}
            >
              <TabsList>
                <TabsTrigger value="7">7 Days</TabsTrigger>
                <TabsTrigger value="30">30 Days</TabsTrigger>
                <TabsTrigger value="90">90 Days</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Currency Selector */}
        <div>
          <label className="text-sm font-medium mb-2 block">
            Select Currencies (up to 6)
          </label>
          <div className="flex flex-wrap gap-2">
            {MAJOR_CURRENCIES.filter((c) => c.code !== "USD").map((currency) => (
              <Badge
                key={currency.code}
                variant={
                  selectedCurrencies.includes(currency.code)
                    ? "default"
                    : "outline"
                }
                className="cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => toggleCurrency(currency.code)}
              >
                {currency.flag} {currency.code}
              </Badge>
            ))}
          </div>
        </div>

        {/* Chart */}
        {isLoading ? (
          <Card>
            <CardContent className="p-6">
              <Skeleton className="h-[400px] w-full" />
            </CardContent>
          </Card>
        ) : (
          <HistoricalChart
            data={data?.data || []}
            currencies={selectedCurrencies}
            baseCurrency="USD"
          />
        )}

        {/* Statistics */}
        {!isLoading && data?.data && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedCurrencies.map((code) => {
              const stats = getStats(code);
              const currency = MAJOR_CURRENCIES.find((c) => c.code === code);

              if (!stats || !currency) return null;

              return (
                <Card key={code}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{currency.flag}</span>
                        <div>
                          <h3 className="font-semibold">{currency.code}</h3>
                          <p className="text-xs text-muted-foreground">
                            {currency.name}
                          </p>
                        </div>
                      </div>
                      {stats.change !== 0 && (
                        <div
                          className={`flex items-center gap-1 ${
                            stats.change > 0 ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {stats.change > 0 ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : (
                            <TrendingDown className="h-4 w-4" />
                          )}
                          <span className="text-sm font-medium">
                            {Math.abs(stats.change).toFixed(2)}%
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Current:</span>
                        <span className="font-mono">
                          {stats.current.toFixed(4)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">High:</span>
                        <span className="font-mono">{stats.high.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Low:</span>
                        <span className="font-mono">{stats.low.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Average:</span>
                        <span className="font-mono">{stats.avg.toFixed(4)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
