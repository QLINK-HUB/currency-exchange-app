import { NextRequest, NextResponse } from "next/server";
import { getExchangeRatesAPI } from "@/lib/api/exchangeRates";
import { format, subDays } from "date-fns";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const days = parseInt(searchParams.get("days") || "30");
    const symbols = searchParams.get("symbols")?.split(",") || ["EUR", "GBP", "JPY"];
    const base = searchParams.get("base") || "USD";

    const endDate = new Date();
    const startDate = subDays(endDate, days);

    const api = getExchangeRatesAPI();
    
    // For free tier, we'll fetch individual daily rates instead of time series
    // Time series requires paid plan
    const promises = [];
    for (let i = 0; i <= days; i++) {
      const date = subDays(endDate, i);
      const dateStr = format(date, "yyyy-MM-dd");
      promises.push(
        api.getHistoricalRates(dateStr, base).catch(() => null)
      );
    }

    const results = await Promise.all(promises);
    const validResults = results.filter((r) => r !== null);

    // Transform to chart-friendly format
    const chartData = validResults.map((result) => {
      if (!result) return null;
      const date = new Date(result.timestamp);
      return {
        date: format(date, "yyyy-MM-dd"),
        ...result.rates,
      };
    }).filter(Boolean);

    return NextResponse.json({
      base,
      data: chartData.reverse(), // Oldest first
    });
  } catch (error) {
    console.error("Error fetching historical rates:", error);
    return NextResponse.json(
      { error: "Failed to fetch historical rates" },
      { status: 500 }
    );
  }
}
