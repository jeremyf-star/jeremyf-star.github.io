#!/usr/bin/env node
const symbols = (process.argv[2] || "QQQ,NVDA,SOL-USD,GLD")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const results = {};
for (const symbol of symbols) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1m&range=1d`;
  const res = await fetch(url, {
    headers: { "User-Agent": "FixlerChallenge/1.0", Accept: "application/json" },
  });
  if (!res.ok) {
    results[symbol] = { error: `HTTP ${res.status}` };
    continue;
  }
  const data = await res.json();
  const meta = data?.chart?.result?.[0]?.meta;
  results[symbol] = {
    price: meta?.regularMarketPrice ?? meta?.previousClose ?? null,
    previousClose: meta?.previousClose ?? null,
    asOf: meta?.regularMarketTime
      ? new Date(meta.regularMarketTime * 1000).toISOString()
      : null,
  };
}

console.log(JSON.stringify(results, null, 2));
