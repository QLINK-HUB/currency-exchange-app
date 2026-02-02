"use client";

import { useCurrencyRates } from "@/hooks/useCurrencyRates";
import { CurrencyConverter } from "@/components/CurrencyConverter";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle } from "lucide-react";

export default function ConverterPage() {
  const { rates, isLoading, isError } = useCurrencyRates("USD");

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <AlertCircle className="h-12 w-12 text-destructive" />
          <p className="text-lg text-destructive">Failed to load exchange rates</p>
          <p className="text-sm text-muted-foreground">
            Please check your API configuration
          </p>
        </div>
      </div>
    );
  }

  if (isLoading || !rates) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-96" />
          </div>
          <Card>
            <CardContent className="p-6 space-y-6">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-10 w-10 mx-auto rounded-full" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-24 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Currency Converter
          </h1>
          <p className="text-muted-foreground">
            Convert between major world currencies with live exchange rates
          </p>
        </div>

        {/* Converter Component */}
        <CurrencyConverter rates={rates.rates} timestamp={rates.timestamp} />

        {/* Info Card */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">About Exchange Rates</h3>
            <p className="text-sm text-muted-foreground">
              Exchange rates are updated hourly and sourced from Open Exchange Rates.
              Cross-currency conversions are calculated automatically. Rates are for
              informational purposes only and may differ from actual trading rates.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
