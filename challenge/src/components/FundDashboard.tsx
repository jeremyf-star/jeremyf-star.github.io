"use client";

import { useEffect, useState, useTransition } from "react";
import { EquityCurve } from "./EquityCurve";
import {
  formatMoney,
  formatPctFromPercent,
  formatQty,
  formatTime,
  pnlClass,
} from "@/lib/format";
import type { AccountView, FundView } from "@/lib/types";

type Props = {
  initialFund: FundView;
  initialAccount: AccountView;
};

export function FundDashboard({ initialFund, initialAccount }: Props) {
  const [fund, setFund] = useState(initialFund);
  const [account, setAccount] = useState(initialAccount);
  const [selectedId, setSelectedId] = useState(initialAccount.meta.accountId);
  const [pending, startTransition] = useTransition();
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  function selectAccount(id: string) {
    setSelectedId(id);
    startTransition(async () => {
      try {
        const res = await fetch(`/api/portfolio?account=${encodeURIComponent(id)}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        setAccount((await res.json()) as AccountView);
      } catch {
        /* keep last */
      }
    });
  }

  useEffect(() => {
    const id = window.setInterval(() => {
      startTransition(async () => {
        try {
          const [fundRes, acctRes] = await Promise.all([
            fetch("/api/accounts", { cache: "no-store" }),
            fetch(`/api/portfolio?account=${encodeURIComponent(selectedId)}`, {
              cache: "no-store",
            }),
          ]);
          if (fundRes.ok) setFund((await fundRes.json()) as FundView);
          if (acctRes.ok) setAccount((await acctRes.json()) as AccountView);
          setUpdatedAt(new Date().toISOString());
        } catch {
          /* keep last */
        }
      });
    }, 60_000);
    return () => window.clearInterval(id);
  }, [selectedId]);

  const end = new Date(`${fund.challengeEnd}T23:59:59Z`);
  const daysLeft = Math.max(
    0,
    Math.ceil((end.getTime() - Date.now()) / 86_400_000),
  );
  const { meta, mandate, positions, trades, snapshots, cash, nav, returnPct } =
    account;

  return (
    <div className="shell">
      <div className="atmosphere" aria-hidden />
      <div className="grain" aria-hidden />

      <header className="topbar">
        <p className="eyebrow">
          Simulated · {fund.accounts.length} accounts · Day {fund.dayNumber} ·{" "}
          {daysLeft} days left
        </p>
        <h1 className="brand">{fund.brand}</h1>
        <p className="tagline">
          Thousand-dollar sleeves · style + model bakeoff AH/global · cadence
          RTH · {fund.challengeStart} → {fund.challengeEnd}
        </p>
      </header>

      <section className="hero-nav" aria-label="Fund total">
        <div className="nav-block">
          <p className="nav-label">Combined NAV</p>
          <p className="nav-value">{formatMoney(fund.totalNav)}</p>
          <p className="nav-return pnl-flat">
            {fund.accounts.length} ×{" "}
            {formatMoney(fund.startingCapitalPerAccount)} starting capital
          </p>
        </div>
        <dl className="stat-row">
          <div>
            <dt>Accounts</dt>
            <dd>{fund.accounts.length}</dd>
          </div>
          <div>
            <dt>Best sleeve</dt>
            <dd className={pnlClass(best(fund).returnPct)}>
              {best(fund).label} {formatPctFromPercent(best(fund).returnPct)}
            </dd>
          </div>
          <div>
            <dt>Marks</dt>
            <dd className="mono-sm">
              {pending
                ? "Refreshing…"
                : fund.quotesAsOf
                  ? formatTime(fund.quotesAsOf, fund.timezone)
                  : "—"}
            </dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd className="mono-sm">Style/bakeoff AH · Cadence RTH</dd>
          </div>
        </dl>
      </section>

      <section className="panel" aria-labelledby="compare-heading">
        <div className="panel-head">
          <h2 id="compare-heading">All sleeves</h2>
          <p>Select a row to open the book</p>
        </div>
        <div className="table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Account</th>
                <th>Kind</th>
                <th>Model pin</th>
                <th>Cash</th>
                <th>Positions</th>
                <th>NAV</th>
                <th>Return</th>
              </tr>
            </thead>
            <tbody>
              {fund.accounts.map((a) => (
                <tr
                  key={a.id}
                  className={a.id === selectedId ? "is-selected" : undefined}
                >
                  <td>
                    <button
                      type="button"
                      className="account-pick"
                      onClick={() => selectAccount(a.id)}
                    >
                      <span className="sym">{a.label}</span>
                      <span className="asset">{a.id}</span>
                    </button>
                  </td>
                  <td>
                    <span className={`kind kind-${a.kind}`}>
                      {kindLabel(a.kind)}
                    </span>
                    {a.tradesPerHour ? (
                      <span className="asset">{a.tradesPerHour}/hr</span>
                    ) : null}
                  </td>
                  <td className="mono-sm model-pin">
                    {a.pinnedModel ?? "—"}
                  </td>
                  <td className="num">{formatMoney(a.cash)}</td>
                  <td className="num">{formatMoney(a.positionsMark)}</td>
                  <td className="num">{formatMoney(a.nav)}</td>
                  <td className={`num ${pnlClass(a.returnPct)}`}>
                    {formatPctFromPercent(a.returnPct)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel account-hero" aria-label="Selected account">
        <div className="panel-head">
          <h2>{mandate.label}</h2>
          <p>{mandate.summary}</p>
        </div>
        {mandate.pinnedModel ? (
          <p className="model-pin-banner">
            Pinned model · <span className="mono-sm">{mandate.pinnedModel}</span>
          </p>
        ) : null}
        {mandate.statusNote ? (
          <p className="status-note">{mandate.statusNote}</p>
        ) : null}
        <div className="nav-block tight">
          <p className="nav-label">Account NAV</p>
          <p className={`nav-value mid ${pnlClass(returnPct)}`}>
            {formatMoney(nav)}
          </p>
          <p className={`nav-return ${pnlClass(returnPct)}`}>
            {formatPctFromPercent(returnPct)} · cash {formatMoney(cash)} ·{" "}
            {account.dayNumber === fund.dayNumber
              ? `day ${account.dayNumber}`
              : null}
          </p>
        </div>
      </section>

      <section className="panel" aria-labelledby="curve-heading">
        <div className="panel-head">
          <h2 id="curve-heading">Equity path</h2>
          <p>{mandate.label} snapshots + live mark</p>
        </div>
        <EquityCurve
          snapshots={snapshots}
          liveNav={nav}
          startingCapital={meta.startingCapital}
        />
      </section>

      <section className="panel" aria-labelledby="book-heading">
        <div className="panel-head">
          <h2 id="book-heading">Open book</h2>
          <p>Marked to last public Yahoo quote</p>
        </div>
        {positions.length === 0 ? (
          <p className="empty-book">
            No open positions — cash {formatMoney(cash)}.
            {mandate.kind === "cadence"
              ? " Cadence fills begin next US RTH session."
              : null}
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Qty</th>
                  <th>Avg</th>
                  <th>Mark</th>
                  <th>Value</th>
                  <th>uP&amp;L</th>
                </tr>
              </thead>
              <tbody>
                {positions.map((p) => (
                  <tr key={p.symbol}>
                    <td>
                      <span className="sym">{p.symbol}</span>
                      <span className="asset">{p.assetClass}</span>
                    </td>
                    <td className="num">{formatQty(p.qty)}</td>
                    <td className="num">{formatMoney(p.avgCost, true)}</td>
                    <td className="num">{formatMoney(p.mark, true)}</td>
                    <td className="num">{formatMoney(p.marketValue)}</td>
                    <td className={`num ${pnlClass(p.unrealizedPnl)}`}>
                      {formatMoney(p.unrealizedPnl)}{" "}
                      <span className="pct">
                        {formatPctFromPercent(p.unrealizedPnlPct)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="panel" aria-labelledby="trades-heading">
        <div className="panel-head">
          <h2 id="trades-heading">Trade log</h2>
          <p>
            {trades.length} fill{trades.length === 1 ? "" : "s"}
            {mandate.kind === "cadence" ? " · mandate-tagged" : ""}
          </p>
        </div>
        {trades.length === 0 ? (
          <p className="empty-book">No fills yet for this sleeve.</p>
        ) : (
          <ul className="trade-list">
            {trades.map((t) => (
              <li key={t.id}>
                <div className="trade-meta">
                  <span className={`side side-${t.side.toLowerCase()}`}>
                    {t.side}
                  </span>
                  <span className="sym">{t.symbol}</span>
                  <span className="mono-sm">
                    {formatQty(t.qty)} @ {formatMoney(t.price, true)}
                  </span>
                  <time dateTime={t.time}>
                    {formatTime(t.time, meta.timezone)}
                  </time>
                </div>
                <p className="rationale">{t.rationale}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="foot">
        <p>
          Paper portfolios only. Quotes via Yahoo Finance public chart API.
          {updatedAt
            ? ` Last client refresh ${formatTime(updatedAt, fund.timezone)}.`
            : null}
        </p>
        {[...fund.quoteErrors, ...account.quoteErrors].length > 0 ? (
          <p className="warn">
            {[...new Set([...fund.quoteErrors, ...account.quoteErrors])].join(
              " · ",
            )}
          </p>
        ) : null}
      </footer>
    </div>
  );
}

function best(fund: FundView) {
  return fund.accounts.reduce((a, b) => (b.returnPct > a.returnPct ? b : a));
}

function kindLabel(kind: AccountView["mandate"]["kind"]) {
  if (kind === "model-bakeoff") return "bakeoff";
  return kind;
}
