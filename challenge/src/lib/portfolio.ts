import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fetchQuotes } from "./quotes";
import type {
  AccountFile,
  AccountSummary,
  AccountView,
  FundIndex,
  FundView,
  MarkedPosition,
  Quote,
} from "./types";

export function dataRoot(): string {
  return path.join(process.cwd(), "data");
}

export function accountsDir(): string {
  return path.join(dataRoot(), "accounts");
}

export function accountPath(accountId: string): string {
  const safe = accountId.replace(/[^a-z0-9-]/gi, "");
  if (safe !== accountId) {
    throw new Error(`Invalid account id: ${accountId}`);
  }
  return path.join(accountsDir(), `${safe}.json`);
}

export async function loadFundIndex(): Promise<FundIndex> {
  const raw = await readFile(path.join(dataRoot(), "fund.json"), "utf8");
  return JSON.parse(raw) as FundIndex;
}

export async function listAccountIds(): Promise<string[]> {
  const fund = await loadFundIndex();
  return fund.accounts.map((a) => a.id);
}

export async function loadAccountFile(accountId: string): Promise<AccountFile> {
  const raw = await readFile(accountPath(accountId), "utf8");
  return JSON.parse(raw) as AccountFile;
}

export async function loadAllAccounts(): Promise<AccountFile[]> {
  const ids = await listAccountIds();
  return Promise.all(ids.map((id) => loadAccountFile(id)));
}

function challengeDayNumber(startDate: string, now = new Date()): number {
  const start = new Date(`${startDate}T00:00:00Z`);
  const diff = Math.floor(
    (Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) -
      Date.UTC(
        start.getUTCFullYear(),
        start.getUTCMonth(),
        start.getUTCDate(),
      )) /
      86_400_000,
  );
  return Math.max(0, diff);
}

export function markPositions(
  account: AccountFile,
  quotes: Record<string, Quote>,
): {
  positions: MarkedPosition[];
  positionsMark: number;
  quoteErrors: string[];
} {
  const quoteErrors: string[] = [];
  const positions = account.positions.map((p) => {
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

function toView(
  account: AccountFile,
  quotes: Record<string, Quote>,
  fetchErrors: string[],
): AccountView {
  const { positions, positionsMark, quoteErrors } = markPositions(
    account,
    quotes,
  );
  const nav = round4(account.cash + positionsMark);
  const returnPct = round4(
    ((nav - account.meta.startingCapital) / account.meta.startingCapital) * 100,
  );
  const quoteTimes = Object.values(quotes)
    .map((q) => q.asOf)
    .sort();

  return {
    meta: account.meta,
    mandate: account.mandate,
    cash: account.cash,
    positions,
    trades: [...account.trades].sort((a, b) =>
      a.time < b.time ? 1 : a.time > b.time ? -1 : 0,
    ),
    snapshots: account.snapshots,
    positionsMark,
    nav,
    returnPct,
    dayNumber: challengeDayNumber(account.meta.challengeStart),
    quotesAsOf: quoteTimes.at(-1) ?? null,
    quoteErrors: [...fetchErrors, ...quoteErrors],
  };
}

export async function getAccountView(accountId: string): Promise<AccountView> {
  const account = await loadAccountFile(accountId);
  const symbols = account.positions.map((p) => p.symbol);
  const { quotes, errors } = await fetchQuotes(symbols);
  return toView(account, quotes, errors);
}

export async function getFundView(): Promise<FundView> {
  const fund = await loadFundIndex();
  const accounts = await loadAllAccounts();
  const symbols = [
    ...new Set(accounts.flatMap((a) => a.positions.map((p) => p.symbol))),
  ];
  const { quotes, errors } = await fetchQuotes(symbols);

  const summaries: AccountSummary[] = accounts.map((account) => {
    const view = toView(account, quotes, []);
    return {
      id: account.meta.accountId,
      label: account.mandate.label,
      kind: account.mandate.kind,
      summary: account.mandate.summary,
      cash: account.cash,
      positionsMark: view.positionsMark,
      nav: view.nav,
      returnPct: view.returnPct,
      positionCount: account.positions.length,
      tradeCount: account.trades.length,
      statusNote: account.mandate.statusNote,
      tradesPerHour: account.mandate.tradesPerHour,
      pinnedModel: account.mandate.pinnedModel,
    };
  });

  const quoteTimes = Object.values(quotes)
    .map((q) => q.asOf)
    .sort();

  return {
    brand: fund.brand,
    challengeStart: fund.challengeStart,
    challengeEnd: fund.challengeEnd,
    timezone: fund.timezone,
    startingCapitalPerAccount: fund.startingCapitalPerAccount,
    dayNumber: challengeDayNumber(fund.challengeStart),
    accounts: summaries,
    totalNav: round4(summaries.reduce((s, a) => s + a.nav, 0)),
    quotesAsOf: quoteTimes.at(-1) ?? null,
    quoteErrors: errors,
  };
}

/** Discover account files even if fund.json drifts (ops helper). */
export async function discoverAccountFiles(): Promise<string[]> {
  const files = await readdir(accountsDir()).catch(() => [] as string[]);
  return files
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
}

function round4(n: number): number {
  return Math.round(n * 10_000) / 10_000;
}
