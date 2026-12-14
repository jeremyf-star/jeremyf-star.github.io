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
import type { PortfolioView } from "@/lib/types";

type Props = {
  initial: PortfolioView;
};

export function Tracker({ initial }: Props) {
  const [data, setData] = useState(initial);
  const [pending, startTransition] = useTransition();
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      startTransition(async () => {
        try {
          const res = await fetch("/api/portfolio", { cache: "no-store" });
          if (!res.ok) return;
          const next = (await res.json()) as PortfolioView;
          setData(next);
          setUpdatedAt(new Date().toISOString());
        } catch {
          /* keep last good view */
        }
      });
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const { meta, positions, trades, snapshots, cash, nav, returnPct, dayNumber } =
    data;
  const end = new Date(`${meta.challengeEnd}T23:59:59Z`);
  const daysLeft = Math.max(
    0,
    Math.ceil((end.getTime() - Date.now()) / 86_400_000),
  );

  return (
    <div className="shell">
      <div className="atmosphere" aria-hidden />
      <div className="grain" aria-hidden />

      <header className="topbar">
        <p className="eyebrow">Simulated · Legal markets only · Day {dayNumber}</p>
        <h1 className="brand">{meta.brand}</h1>
        <p className="tagline">
          Thousand-dollar challenge · {meta.challengeStart} → {meta.challengeEnd}
        </p>
      </header>

      <section className="hero-nav" aria-label="Portfolio value">
        <div className="nav-block">
          <p className="nav-label">Net asset value</p>
          <p className={`nav-value ${pnlClass(returnPct)}`}>
            {formatMoney(nav)}
          </p>
          <p className={`nav-return ${pnlClass(returnPct)}`}>
            {formatPctFromPercent(returnPct)} vs ${meta.startingCapital.toLocaleString()}
            start
          </p>
        </div>
        <dl className="stat-row">
          <div>
            <dt>Cash</dt>
            <dd>{formatMoney(cash)}</dd>
          </div>
          <div>
            <dt>Positions</dt>
            <dd>{formatMoney(data.positionsMark)}</dd>
          </div>
          <div>
            <dt>Days left</dt>
            <dd>{daysLeft}</dd>
          </div>
          <div>
            <dt>Marks</dt>
            <dd className="mono-sm">
              {pending ? "Refreshing…" : data.quotesAsOf
                ? formatTime(data.quotesAsOf, meta.timezone)
                : "—"}
            </dd>
          </div>
        </dl>
      </section>

      <section className="panel" aria-labelledby="curve-heading">
        <div className="panel-head">
          <h2 id="curve-heading">Equity path</h2>
          <p>Daily snapshots plus live mark</p>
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
      </section>

      <section className="panel" aria-labelledby="trades-heading">
        <div className="panel-head">
          <h2 id="trades-heading">Trade log</h2>
          <p>Every simulated fill with rationale</p>
        </div>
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
      </section>

      <footer className="foot">
        <p>
          Paper portfolio only. Quotes via Yahoo Finance public chart API.
          {updatedAt ? ` Last client refresh ${formatTime(updatedAt, meta.timezone)}.` : null}
        </p>
        {data.quoteErrors.length > 0 ? (
          <p className="warn">{data.quoteErrors.join(" · ")}</p>
        ) : null}
      </footer>
    </div>
  );
}
