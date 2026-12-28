import { NextRequest, NextResponse } from "next/server";
import { fetchQuotes } from "@/lib/quotes";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const symbolsParam = req.nextUrl.searchParams.get("symbols") ?? "";
  const symbols = symbolsParam
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean)
    .slice(0, 20);

  if (symbols.length === 0) {
    return NextResponse.json(
      { error: "Pass ?symbols=QQQ,NVDA (comma-separated, max 20)" },
      { status: 400 },
    );
  }

  try {
    const result = await fetchQuotes(symbols);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Quote fetch failed" },
      { status: 500 },
    );
  }
}
