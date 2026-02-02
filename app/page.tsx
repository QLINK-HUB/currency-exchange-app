"use client";

import { useState } from "react";
import { useCurrencyRates } from "@/hooks/useCurrencyRates";
import { useFavorites } from "@/hooks/useFavorites";
import { CurrencyCard } from "@/components/CurrencyCard";
import { CurrencyGridSkeleton } from "@/components/LoadingSkeletons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { MAJOR_CURRENCIES, getCurrencyByCode } from "@/lib/constants";
import { RefreshCw, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { toast } from "sonner";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");
  const { rates, isLoading, isError, refresh } = useCurrencyRates("USD");
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const handleRefresh = async () => {
    toast.promise(refresh(), {
      loading: "Refreshing rates...",
      success: "Rates updated successfully!",
      error: "Failed to refresh rates",
    });
  };

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <p className="text-lg text-destructive">Failed to load exchange rates</p>
          <p className="text-sm text-muted-foreground">
            Please check your API key in .env.local file
          </p>
          <Button onClick={handleRefresh}>Try Again</Button>
        </div>
      </div>
    );
  }

  if (isLoading || !rates) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="h-20 space-y-2">
            <div className="h-8 w-64 bg-muted animate-pulse rounded" />
            <div className="h-4 w-48 bg-muted animate-pulse rounded" />
          </div>
          <CurrencyGridSkeleton />
        </div>
      </div>
    );
  }

  const favoriteCurrencies = MAJOR_CURRENCIES.filter((currency) =>
    favorites.includes(currency.code)
  );

  const displayedCurrencies =
    activeTab === "favorites" ? favoriteCurrencies : MAJOR_CURRENCIES;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Live Exchange Rates
            </h1>
            <p className="text-muted-foreground">
              Base: USD • Last updated:{" "}
              {format(new Date(rates.timestamp), "MMM d, yyyy HH:mm")}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            className="w-fit"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">
              All Currencies
              <Badge variant="secondary" className="ml-2">
                {MAJOR_CURRENCIES.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="favorites">
              <Star className="h-4 w-4 mr-1" />
              Favorites
              <Badge variant="secondary" className="ml-2">
                {favorites.length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            {displayedCurrencies.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[300px] gap-2">
                <p className="text-muted-foreground">No currencies to display</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {displayedCurrencies.map((currency) => (
                  <CurrencyCard
                    key={currency.code}
                    currency={currency}
                    rate={rates.rates[currency.code] || 0}
                    baseSymbol="$"
                    isFavorite={isFavorite(currency.code)}
                    onToggleFavorite={() => toggleFavorite(currency.code)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="favorites" className="mt-6">
            {displayedCurrencies.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[300px] gap-2">
                <Star className="h-12 w-12 text-muted-foreground" />
                <p className="text-lg font-medium">No favorites yet</p>
                <p className="text-sm text-muted-foreground">
                  Click the star icon on any currency to add it to favorites
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {displayedCurrencies.map((currency) => (
                  <CurrencyCard
                    key={currency.code}
                    currency={currency}
                    rate={rates.rates[currency.code] || 0}
                    baseSymbol="$"
                    isFavorite={isFavorite(currency.code)}
                    onToggleFavorite={() => toggleFavorite(currency.code)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
