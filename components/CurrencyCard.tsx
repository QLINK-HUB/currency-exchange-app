"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { Currency } from "@/types/currency";
import { cn } from "@/lib/utils";

interface CurrencyCardProps {
  currency: Currency;
  rate: number;
  previousRate?: number;
  baseSymbol?: string;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export function CurrencyCard({
  currency,
  rate,
  previousRate,
  baseSymbol = "$",
  isFavorite = false,
  onToggleFavorite,
}: CurrencyCardProps) {
  const change = previousRate ? ((rate - previousRate) / previousRate) * 100 : 0;
  const isPositive = change > 0;
  const isNegative = change < 0;

  return (
    <Card className="relative hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">{currency.flag}</span>
            <div>
              <h3 className="font-semibold text-lg">{currency.code}</h3>
              <p className="text-xs text-muted-foreground">{currency.name}</p>
            </div>
          </div>
          {onToggleFavorite && (
            <button
              onClick={onToggleFavorite}
              className="text-muted-foreground hover:text-yellow-500 transition-colors"
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Star
                className={cn("h-5 w-5", isFavorite && "fill-yellow-500 text-yellow-500")}
              />
            </button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold">
              {currency.symbol}
              {rate.toFixed(4)}
            </span>
            <span className="text-sm text-muted-foreground">
              per {baseSymbol}1
            </span>
          </div>
          
          {previousRate && change !== 0 && (
            <Badge
              variant="outline"
              className={cn(
                "font-mono text-xs",
                isPositive && "border-green-500 text-green-600",
                isNegative && "border-red-500 text-red-600"
              )}
            >
              {isPositive && "+"}{change.toFixed(2)}%
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
