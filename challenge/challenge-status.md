# Fixler Fund — challenge status

Last structural update: **2026-12-15 ≈3:51pm PT** — bakeoff eliminated; **8 sleeves** only; cadence timer **15 min**.

Last NAV mark: **2026-12-16 ≈2:00pm PT** (equity regular close + live crypto). Tip after this mark is the publish of that commit. Prior cadence tip `9ad0be0` (12:45 PT final RTH slice).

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

## Session notes (day-2 mark, 2026-12-16 14:00 PT)

- **NO TRADE.** News since the 10am sweep is the same tape: tech relief rally into the cash close, dollar still firm, January hike still priced. BTC bounced off the morning low (~$42.7k at 10am) to about $43,947; still below the day-1 mark. No new headline that changes a style sleeve.
- Thu Dec 17, 6:00 AM PT: **NO TRADE.** Books unchanged. Overnight extends Wednesday’s chip bounce (Nasdaq futures about +1.5–1.9%, NVDA premarket about +5%) into Lutnick testimony and Micron’s after-close print. Claims 181k vs 195k expected; Philly Fed 2.3 vs 12 expected. Those pull opposite ways and leave the January hike priced. BTC about $45.5k is a bounce off the day-2 mark, not a new break. Not material enough to flag.
- Thu Dec 17, 10:00 AM PT: **NO TRADE.** Books unchanged. Cash session is the same chip bounce (Nasdaq about +3%, NVDA about +8–10%). Lutnick’s hearing produced no license revocation; Bessent still bars chips past the H200. Anthropic’s reported $17B Nvidia talks are not a deal. Micron’s $25B New York packaging line starts in 2031; the print is still after the close. Claims, Philly Fed, and the priced January hike are unchanged. 10-year near 4.98% and oil up about 3% on Hormuz do not change that. BTC spiked toward $46.2k and is back near $45.5–45.9k. Not material enough to flag.
- Cadence RTH day fills (15-min ticks, 6:30am–12:45pm PT): c10 **183** · c25 **173** · c100 **842**. Marks only at 2pm.

## Marks at day-2 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-1 |
|---------|------|-----|-------------|--------------|
| baseline | style | $979.19 | −2.08% | +0.55% |
| index-only | style | $989.96 | −1.00% | +1.30% |
| momentum-swing | style | $1040.63 | +4.06% | +1.89% |
| crypto-tilt | style | $939.04 | −6.10% | −2.58% |
| defensive | style | $989.20 | −1.08% | −0.49% |
| cadence-10 | cadence | $989.70 | −1.03% | +1.13% |
| cadence-25 | cadence | $989.38 | −1.06% | +1.10% |
| cadence-100 | cadence | $988.08 | −1.19% | +1.11% |

**Combined NAV (8 sleeves):** $7,905.19 (−1.19% vs $8,000). Prior combined mark (day-1) was $7,864.85.

## Key marks used (day-2 14:00 PT)

Equity prints are the 1:00 PM PT regular close. Crypto is the live print near 2:01 PM PT.

| Symbol | Mark |
|--------|------|
| SPY | 696.15 |
| QQQ | 638.94 |
| IWM | 258.54 |
| NVDA | 123.28 |
| TSLA | 363.56 |
| XLK | 156.54 |
| ORCL | 112.42 |
| GLD | 335.09 |
| TLT | 81.64 |
| SCHD | 33.17 |
| QYLD | 16.74 |
| BTC-USD | 43947.48 |
| ETH-USD | 1350.12 |
| SOL-USD | 54.00 |

Window ends **2027-01-14** America/Los_Angeles. Live: https://fixler-fund.apps.grok.bot
