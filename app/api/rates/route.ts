import { NextRequest, NextResponse } from "next/server";
import { getExchangeRatesAPI } from "@/lib/api/exchangeRates";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const base = searchParams.get("base") || "USD";

    const api = getExchangeRatesAPI();
    const rates = await api.getLatestRates(base);

    return NextResponse.json(rates);
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    return NextResponse.json(
      { error: "Failed to fetch exchange rates" },
      { status: 500 }
    );
  }
}
