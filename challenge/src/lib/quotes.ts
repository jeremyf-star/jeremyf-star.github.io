import type { Quote } from "./types";

const YAHOO_CHART =
  "https://query1.finance.yahoo.com/v8/finance/chart";

export async function fetchYahooQuote(symbol: string): Promise<Quote> {
  const url = `${YAHOO_CHART}/${encodeURIComponent(symbol)}?interval=1m&range=1d`;
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; FixlerChallenge/1.0; +https://jeremyf-star.github.io)",
      Accept: "application/json",
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Yahoo quote failed for ${symbol}: HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    chart?: {
      result?: Array<{
        meta?: {
          regularMarketPrice?: number;
          previousClose?: number;
          chartPreviousClose?: number;
          regularMarketTime?: number;
        };
      }>;
      error?: { description?: string };
    };
  };

  const meta = data.chart?.result?.[0]?.meta;
  if (!meta) {
    throw new Error(
      data.chart?.error?.description ?? `No quote data for ${symbol}`,
    );
  }

  const price =
    meta.regularMarketPrice ??
    meta.previousClose ??
    meta.chartPreviousClose;

  if (typeof price !== "number" || !Number.isFinite(price)) {
    throw new Error(`Invalid price for ${symbol}`);
  }

  const asOf = meta.regularMarketTime
    ? new Date(meta.regularMarketTime * 1000).toISOString()
    : new Date().toISOString();

  return {
    symbol,
    price,
    asOf,
    source: "yahoo-finance",
    previousClose: meta.previousClose ?? meta.chartPreviousClose,
  };
}

export async function fetchQuotes(
  symbols: string[],
): Promise<{ quotes: Record<string, Quote>; errors: string[] }> {
  const unique = [...new Set(symbols.filter(Boolean))];
  const quotes: Record<string, Quote> = {};
  const errors: string[] = [];

  await Promise.all(
    unique.map(async (symbol) => {
      try {
        quotes[symbol] = await fetchYahooQuote(symbol);
      } catch (err) {
        errors.push(err instanceof Error ? err.message : String(err));
      }
    }),
  );

  return { quotes, errors };
}
