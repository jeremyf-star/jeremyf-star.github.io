import { readFile } from "node:fs/promises";
import path from "node:path";
import { fetchQuotes } from "./quotes";
import type {
  MarkedPosition,
  PortfolioFile,
  PortfolioView,
  Quote,
} from "./types";

export function portfolioPath(): string {
  return path.join(process.cwd(), "data", "portfolio.json");
}

export async function loadPortfolioFile(): Promise<PortfolioFile> {
  const raw = await readFile(portfolioPath(), "utf8");
  return JSON.parse(raw) as PortfolioFile;
}

function challengeDayNumber(startDate: string, now = new Date()): number {
  const start = new Date(`${startDate}T00:00:00Z`);
  const diff = Math.floor(
    (Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) -
      Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate())) /
      86_400_000,
  );
  return Math.max(0, diff);
}

export function markPositions(
  portfolio: PortfolioFile,
  quotes: Record<string, Quote>,
): { positions: MarkedPosition[]; positionsMark: number; quoteErrors: string[] } {
  const quoteErrors: string[] = [];
  const positions = portfolio.positions.map((p) => {
    const quote = quotes[p.symbol];
    const mark = quote?.price ?? p.avgCost;
    if (!quote) {
      quoteErrors.push(`Missing live quote for ${p.symbol}; using avg cost`);
    }
    const marketValue = round4(p.qty * mark);
    const unrealizedPnl = round4(marketValue - p.costBasis);
    const unrealizedPnlPct =
      p.costBasis === 0 ? 0 : round4((unrealizedPnl / p.costBasis) * 100);

    return {
      ...p,
      mark,
      marketValue,
      unrealizedPnl,
      unrealizedPnlPct,
      quoteAsOf: quote?.asOf,
    };
  });

  const positionsMark = round4(
    positions.reduce((sum, p) => sum + p.marketValue, 0),
  );

  return { positions, positionsMark, quoteErrors };
}

export async function getPortfolioView(): Promise<PortfolioView> {
  const portfolio = await loadPortfolioFile();
  const symbols = portfolio.positions.map((p) => p.symbol);
  const { quotes, errors } = await fetchQuotes(symbols);
  const { positions, positionsMark, quoteErrors } = markPositions(
    portfolio,
    quotes,
  );
  const nav = round4(portfolio.cash + positionsMark);
  const returnPct = round4(
    ((nav - portfolio.meta.startingCapital) / portfolio.meta.startingCapital) *
      100,
  );

  const quoteTimes = Object.values(quotes)
    .map((q) => q.asOf)
    .sort();

  return {
    meta: portfolio.meta,
    cash: portfolio.cash,
    positions,
    trades: [...portfolio.trades].sort((a, b) =>
      a.time < b.time ? 1 : a.time > b.time ? -1 : 0,
    ),
    snapshots: portfolio.snapshots,
    positionsMark,
    nav,
    returnPct,
    dayNumber: challengeDayNumber(portfolio.meta.challengeStart),
    quotesAsOf: quoteTimes.at(-1) ?? null,
    quoteErrors: [...errors, ...quoteErrors],
  };
}

function round4(n: number): number {
  return Math.round(n * 10_000) / 10_000;
}
