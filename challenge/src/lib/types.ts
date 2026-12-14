export type AssetClass = "equity" | "etf" | "crypto" | "option" | "other";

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
  startingCapital: number;
  currency: string;
  challengeStart: string;
  challengeEnd: string;
  timezone: string;
  version: number;
  notes?: string;
};

export type PortfolioFile = {
  meta: PortfolioMeta;
  cash: number;
  positions: Position[];
  trades: Trade[];
  snapshots: Snapshot[];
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

export type PortfolioView = {
  meta: PortfolioMeta;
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
