#!/usr/bin/env node
/**
 * RTH cadence runner for Fixler Fund cadence-10 / cadence-25 / cadence-100.
 *
 * Scope: CADENCE MANDATES ONLY. Style sleeves (baseline, index-only, etc.) may
 * trade after-hours, pre-market, and non-US venues whenever a public quote
 * exists — edit those account JSON files directly; do not use this script.
 *
 * Usage:
 *   node scripts/cadence-runner.mjs               # ~1 minute of fills (default)
 *   node scripts/cadence-runner.mjs --minutes 15  # one 15-minute RTH timer slot (standard)
 *   node scripts/cadence-runner.mjs --account cadence-10
 *   node scripts/cadence-runner.mjs --dry-run
 *   node scripts/cadence-runner.mjs --force       # ignore RTH gate (ops/testing only)
 *
 * Fill count ≈ round(tradesPerHour * minutes / 60) as micro round-trips on
 * liquid names (SPY, QQQ, NVDA). Outside America/Los_Angeles RTH
 * (~6:30am–1:00pm PT) this runner refuses cadence fills unless --force is set.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.join(__dirname, "..", "data");
const ACCOUNTS_DIR = path.join(DATA, "accounts");
const CADENCE_IDS = ["cadence-10", "cadence-25", "cadence-100"];
const UNIVERSE = ["SPY", "QQQ", "NVDA"];

const argv = process.argv.slice(2);
const args = new Set(argv);
const dryRun = args.has("--dry-run");
const force = args.has("--force");
const accountArgIdx = argv.indexOf("--account");
const onlyAccount =
  accountArgIdx >= 0 ? argv[accountArgIdx + 1] : null;
const minutesIdx = argv.indexOf("--minutes");
const slotMinutes = Math.max(
  1,
  minutesIdx >= 0 ? Number(argv[minutesIdx + 1]) || 1 : 1,
);

function r4(n) {
  return Math.round(n * 10000) / 10000;
}

function nowInLA() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const weekday = get("weekday");
  const hour = Number(get("hour"));
  const minute = Number(get("minute"));
  return { weekday, hour, minute, minutes: hour * 60 + minute };
}

function isRth(now = nowInLA()) {
  const weekend = now.weekday === "Sat" || now.weekday === "Sun";
  // 6:30am–1:00pm PT ≈ US cash RTH for this challenge mandate
  return !weekend && now.minutes >= 6 * 60 + 30 && now.minutes < 13 * 60;
}

async function yahoo(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1m&range=1d`;
  const res = await fetch(url, {
    headers: { "User-Agent": "FixlerCadence/1.0", Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`quote ${symbol}: HTTP ${res.status}`);
  const data = await res.json();
  const meta = data?.chart?.result?.[0]?.meta;
  const price = meta?.regularMarketPrice ?? meta?.previousClose;
  if (typeof price !== "number") throw new Error(`no price for ${symbol}`);
  return price;
}

function applyBuy(account, symbol, qty, price, rationale, mandateId, time) {
  const notional = r4(qty * price);
  if (account.cash + 1e-9 < notional) return null;
  account.cash = r4(account.cash - notional);
  const existing = account.positions.find((p) => p.symbol === symbol);
  if (existing) {
    const costBasis = r4(existing.costBasis + notional);
    const newQty = existing.qty + qty;
    existing.qty = newQty;
    existing.costBasis = costBasis;
    existing.avgCost = r4(costBasis / newQty);
  } else {
    account.positions.push({
      symbol,
      qty,
      avgCost: price,
      costBasis: notional,
      assetClass: "etf",
    });
  }
  const id = `t${String(account.trades.length + 1).padStart(3, "0")}`;
  account.trades.push({
    id,
    time,
    symbol,
    side: "BUY",
    qty,
    price,
    notional,
    rationale,
    venue: "yahoo-last",
    mandateId,
  });
  return notional;
}

function applySell(account, symbol, qty, price, rationale, mandateId, time) {
  const pos = account.positions.find((p) => p.symbol === symbol);
  if (!pos || pos.qty + 1e-12 < qty) return null;
  const notional = r4(qty * price);
  account.cash = r4(account.cash + notional);
  const soldCost = r4(pos.avgCost * qty);
  pos.qty = r4(pos.qty - qty);
  pos.costBasis = r4(pos.costBasis - soldCost);
  if (pos.qty <= 1e-9) {
    account.positions = account.positions.filter((p) => p.symbol !== symbol);
  }
  const id = `t${String(account.trades.length + 1).padStart(3, "0")}`;
  account.trades.push({
    id,
    time,
    symbol,
    side: "SELL",
    qty,
    price,
    notional,
    rationale,
    venue: "yahoo-last",
    mandateId,
  });
  return notional;
}

/** Sell micro slices so a planned BUY can clear — prefer recycle over idle skips. */
function recycleForCash(
  account,
  needCash,
  quotes,
  buySymbol,
  mandateId,
  time,
  tph,
) {
  let recycled = 0;
  // Prefer freeing cash from names other than the BUY target first.
  const order = [
    ...UNIVERSE.filter((s) => s !== buySymbol),
    buySymbol,
  ];
  for (const sym of order) {
    if (account.cash + 1e-9 >= needCash) break;
    const pos = account.positions.find((p) => p.symbol === sym);
    if (!pos || pos.qty <= 1e-9) continue;
    const price = quotes[sym];
    if (typeof price !== "number" || price <= 0) continue;
    const shortfall = Math.max(0, needCash - account.cash);
    // Micro slice: cover shortfall, but never more than half the lot.
    const qtyNeeded = r4(Math.max(0.001, shortfall / price));
    const sellQty = r4(Math.min(qtyNeeded, pos.qty * 0.5, pos.qty));
    if (sellQty <= 0) continue;
    const ok = applySell(
      account,
      sym,
      sellQty,
      price,
      `Cadence ${tph}/hr — recycle ${sym} to fund fills`,
      mandateId,
      time,
    );
    if (ok != null) recycled += 1;
  }
  return recycled;
}

function tryBuyWithRecycle(
  account,
  symbol,
  qty,
  price,
  quotes,
  rationale,
  mandateId,
  time,
  tph,
) {
  let made = 0;
  let ok = applyBuy(account, symbol, qty, price, rationale, mandateId, time);
  if (ok != null) return { made: 1, bought: true };

  const need = r4(qty * price);
  const recycled = recycleForCash(
    account,
    need,
    quotes,
    symbol,
    mandateId,
    time,
    tph,
  );
  made += recycled;

  // Re-size to whatever cash we freed (still micro).
  const fundedNotional = Math.min(
    25,
    Math.max(Math.min(5, account.cash * 0.95), account.cash * 0.02),
  );
  const retryQty = r4(Math.max(0.001, fundedNotional / price));
  if (account.cash + 1e-9 >= r4(retryQty * price)) {
    ok = applyBuy(
      account,
      symbol,
      retryQty,
      price,
      rationale,
      mandateId,
      time,
    );
    if (ok != null) made += 1;
  }
  return { made, bought: ok != null };
}

async function runAccount(accountId, quotes, minutes = slotMinutes) {
  const file = path.join(ACCOUNTS_DIR, `${accountId}.json`);
  const account = JSON.parse(await readFile(file, "utf8"));
  const tph = account.mandate?.tradesPerHour;
  if (!tph) throw new Error(`${accountId} missing tradesPerHour`);

  // Slot fill count tracks mandate rate: round(tph * minutes / 60).
  const fillsThisTick = Math.max(0, Math.round((tph * minutes) / 60));
  if (fillsThisTick === 0) {
    return {
      accountId,
      fillsThisTick: 0,
      made: 0,
      cash: account.cash,
      trades: account.trades.length,
      skipped: "rate_rounds_to_zero_this_slot",
    };
  }
  const time = new Date().toISOString();
  let made = 0;

  for (let i = 0; i < fillsThisTick; i++) {
    const symbol = UNIVERSE[i % UNIVERSE.length];
    const price = quotes[symbol];
    // Micro size: ~$8–$25 notional so 100/hr stays inside $1000
    const targetNotional = Math.min(25, Math.max(5, account.cash * 0.02));
    const qty = r4(Math.max(0.001, targetNotional / price));
    const mandateId = account.mandate.id;

    if (i % 2 === 0) {
      const result = tryBuyWithRecycle(
        account,
        symbol,
        qty,
        price,
        quotes,
        `Cadence ${tph}/hr mandate tick — accumulate ${symbol}`,
        mandateId,
        time,
        tph,
      );
      made += result.made;
    } else {
      const pos = account.positions.find((p) => p.symbol === symbol);
      const sellQty = pos ? Math.min(qty, r4(pos.qty * 0.5 || qty)) : 0;
      if (sellQty > 0) {
        const ok = applySell(
          account,
          symbol,
          sellQty,
          price,
          `Cadence ${tph}/hr mandate tick — recycle ${symbol}`,
          mandateId,
          time,
        );
        if (ok != null) made += 1;
      } else {
        const result = tryBuyWithRecycle(
          account,
          symbol,
          qty,
          price,
          quotes,
          `Cadence ${tph}/hr mandate tick — seed ${symbol}`,
          mandateId,
          time,
          tph,
        );
        made += result.made;
      }
    }
  }

  if (account.mandate.statusNote) {
    account.mandate.statusNote = `RTH cadence active — target ${tph} trades/hour on ${UNIVERSE.join(", ")}.`;
  }

  if (!dryRun) {
    await writeFile(file, JSON.stringify(account, null, 2) + "\n");
  }

  return { accountId, fillsThisTick, made, cash: account.cash, trades: account.trades.length };
}

const la = nowInLA();
if (!isRth(la) && !force) {
  console.log(
    JSON.stringify(
      {
        ok: false,
        reason: "outside_rth",
        local: la,
        message:
          "Cadence mandates only: engines trade ~6:30am–1:00pm America/Los_Angeles on weekdays. Style sleeves may still trade AH/global with a public quote. Use --force only for cadence ops tests.",
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

const targets = onlyAccount ? [onlyAccount] : CADENCE_IDS;
const quotes = Object.fromEntries(
  await Promise.all(UNIVERSE.map(async (s) => [s, await yahoo(s)])),
);

const results = [];
for (const id of targets) {
  if (!CADENCE_IDS.includes(id)) {
    results.push({ accountId: id, error: "not a cadence account" });
    continue;
  }
  results.push(await runAccount(id, quotes));
}

console.log(
  JSON.stringify(
    { ok: true, dryRun, force, minutes: slotMinutes, local: la, quotes, results },
    null,
    2,
  ),
);
