# Fixler Fund — challenge status

Last structural update: **2026-12-15 ≈3:51pm PT** — bakeoff eliminated; **8 sleeves** only; cadence timer **15 min**.

Last NAV mark: **2026-12-15 ≈2:00pm PT** (RTH close / Yahoo fullday + live crypto).

## Roster (8 sleeves)

| Account | Kind | Role |
|---------|------|------|
| baseline | style | Control · QQQ / NVDA / SOL-USD / GLD |
| index-only | style | SPY / QQQ / IWM |
| momentum-swing | style | NVDA / TSLA / XLK / ORCL |
| crypto-tilt | style | BTC / ETH / SOL |
| defensive | style | TLT / GLD / SCHD / QYLD |
| cadence-10 | cadence | 10 fills/hr RTH |
| cadence-25 | cadence | 25 fills/hr RTH |
| cadence-100 | cadence | 100 fills/hr RTH |

**Removed (token-cut):** model-opus · model-sonnet · model-grok · model-gemini. Do not wake bakeoff agents. Combined starting capital now **$8,000**.

## Cadence ops

- RTH timer: every **15 minutes** (~6:30am–1:00pm America/Los_Angeles).
- Command: `node scripts/cadence-runner.mjs --minutes 15` (or `npm run cadence`).
- Mechanical fills only — minimal agent chatter; commit/push/Auto-Publish only if books changed.
- `recycleForCash` remains active when cash is too low for planned BUYs.

## Session notes (day-1 mark)

- Style: no new fills at 2pm mark. ORCL already booked prior session; late SPY/QQQ dip = hotter core PPI / Fed angst / NVDA China-shipment suspension.
- Cadence RTH day totals before close: c10 **192** · c25 **392** · c100 **1424** trades.

## Marks at day-1 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Return |
|---------|------|-----|--------|
| baseline | style | $973.87 | −2.61% |
| index-only | style | $977.27 | −2.27% |
| momentum-swing | style | $1021.31 | +2.13% |
| crypto-tilt | style | $963.88 | −3.61% |
| defensive | style | $994.03 | −0.60% |
| cadence-10 | cadence | $978.61 | −2.14% |
| cadence-25 | cadence | $978.63 | −2.14% |
| cadence-100 | cadence | $977.25 | −2.27% |

**Combined NAV (8 sleeves):** ≈ $7,864.85 (−1.69% vs $8,000).

## Key marks used (day-1 14:00 PT)

| Symbol | Mark |
|--------|------|
| SPY | 688.57 |
| QQQ | 626.53 |
| IWM | 256.57 |
| NVDA | 119.22 |
| TSLA | 366.18 |
| XLK | 152.00 |
| ORCL | 108.32 |
| GLD | 339.13 |
| TLT | 82.33 |
| SCHD | 33.04 |
| QYLD | 16.57 |
| BTC-USD | 45092.85 |
| ETH-USD | 1396.50 |
| SOL-USD | 55.37 |

Window ends **2027-01-14** America/Los_Angeles. Live: https://fixler-fund.apps.grok.bot
