export type AssetClass = "equity" | "etf" | "crypto" | "option" | "other";

export type MandateKind = "style" | "cadence";

export type Mandate = {
  id: string;
  label: string;
  kind: MandateKind;
  summary: string;
  rthOnly: boolean;
  tradesPerHour?: number;
  universe: string[];
  statusNote?: string;
};

export type Position = {
  symbol: string;
  qty: number;
  avgCost: number;
  costBasis: number;
  assetClass: AssetClass;
};

export type Trade = {
  id: string;
  time: string;
  symbol: string;
  side: "BUY" | "SELL";
  qty: number;
  price: number;
  notional: number;
  rationale: string;
  venue?: string;
  mandateId?: string;
};

export type Snapshot = {
  date: string;
  label?: string;
  cash: number;
  positionsMark: number;
  nav: number;
  returnPct: number;
  note?: string;
};

export type PortfolioMeta = {
  name: string;
  brand: string;
  accountId: string;
  startingCapital: number;
  currency: string;
  challengeStart: string;
  challengeEnd: string;
  timezone: string;
  version: number;
  notes?: string;
};

export type AccountFile = {
  meta: PortfolioMeta;
  mandate: Mandate;
  cash: number;
  positions: Position[];
  trades: Trade[];
  snapshots: Snapshot[];
};

/** @deprecated single-book shape; prefer AccountFile */
export type PortfolioFile = AccountFile;

export type FundIndex = {
  brand: string;
  challengeStart: string;
  challengeEnd: string;
  timezone: string;
  startingCapitalPerAccount: number;
  accounts: Array<{
    id: string;
    label: string;
    kind: MandateKind;
  }>;
};

export type Quote = {
  symbol: string;
  price: number;
  asOf: string;
  source: string;
  previousClose?: number;
};

export type MarkedPosition = Position & {
  mark: number;
  marketValue: number;
  unrealizedPnl: number;
  unrealizedPnlPct: number;
  quoteAsOf?: string;
};

export type AccountView = {
  meta: PortfolioMeta;
  mandate: Mandate;
  cash: number;
  positions: MarkedPosition[];
  trades: Trade[];
  snapshots: Snapshot[];
  positionsMark: number;
  nav: number;
  returnPct: number;
  dayNumber: number;
  quotesAsOf: string | null;
  quoteErrors: string[];
};

export type AccountSummary = {
  id: string;
  label: string;
  kind: MandateKind;
  summary: string;
  cash: number;
  positionsMark: number;
  nav: number;
  returnPct: number;
  positionCount: number;
  tradeCount: number;
  statusNote?: string;
  tradesPerHour?: number;
};

export type FundView = {
  brand: string;
  challengeStart: string;
  challengeEnd: string;
  timezone: string;
  startingCapitalPerAccount: number;
  dayNumber: number;
  accounts: AccountSummary[];
  totalNav: number;
  quotesAsOf: string | null;
  quoteErrors: string[];
};

/** Back-compat alias used by older Tracker props */
export type PortfolioView = AccountView;
