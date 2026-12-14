const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const moneyPrecise = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 4,
});

const pct = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: "exceptZero",
});

export function formatMoney(n: number, precise = false): string {
  return (precise ? moneyPrecise : money).format(n);
}

export function formatPctFromPercent(n: number): string {
  return pct.format(n / 100);
}

export function formatQty(n: number): string {
  return Number.isInteger(n)
    ? String(n)
    : n.toLocaleString("en-US", { maximumFractionDigits: 4 });
}

export function formatTime(iso: string, timeZone = "America/Los_Angeles"): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(iso));
}

export function pnlClass(n: number): string {
  if (n > 0.00005) return "pnl-up";
  if (n < -0.00005) return "pnl-down";
  return "pnl-flat";
}
