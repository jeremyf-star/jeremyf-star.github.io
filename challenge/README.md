# FIXLER — Multi-Account Fund

Simulated Fixler Fund: **eight $1000** sleeves for Jeremy Fixler (through **2027-01-14**).

## Accounts

| Id | Mandate |
|----|---------|
| `baseline` | Original book (QQQ / NVDA / SOL-USD / GLD) — control |
| `index-only` | Broad ETFs only |
| `momentum-swing` | Liquid single names + sector ETFs |
| `crypto-tilt` | BTC / ETH / SOL |
| `defensive` | TLT / GLD / SCHD / QYLD |
| `cadence-10` | 10 trades/hour during US RTH |
| `cadence-25` | 25 trades/hour during US RTH |
| `cadence-100` | 100 trades/hour during US RTH |

Model bakeoff sleeves were removed (token-cut). Challenge is style + cadence only.

## Run locally

```bash
cd challenge
npm install
npm run dev
```

## Data

- Fund index: `data/fund.json`
- Per account: `data/accounts/<id>.json`
- Quote CLI: `npm run quotes -- SPY,QQQ,NVDA`
- Cadence runner (RTH rate mandates only): `npm run cadence` · dry: `npm run cadence:dry`

Style sleeves may trade AH / pre-market / non-US when quoteable. Cadence engines refuse fills outside ~6:30am–1:00pm America/Los_Angeles unless `--force` (ops/testing only).

Cadence timer wakes every **15 minutes** RTH: `node scripts/cadence-runner.mjs --minutes 15`.
