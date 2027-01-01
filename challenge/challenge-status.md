# Fixler Fund — challenge status

Last structural update: **2026-12-15 ≈3:51pm PT** — bakeoff eliminated; **8 sleeves** only; cadence timer **15 min**.

Last NAV mark: **2027-01-01 ≈2:00pm PT** (Thursday cash close + live crypto; market holiday). Combined **$8,216.88**. Thu cadence final tip `52a149c`. Thu cadence fills **182/156/823**. Fri Jan 1 cadence fills **0** (market holiday). Fri Jan 1 6:00 AM PT sweep: **NO TRADE**. Fri Jan 1 10:00 AM PT sweep: **NO TRADE**. Fri Jan 1 2:00 PM PT mark: **NO TRADE**. Sat cadence fills **0**. Sun cadence fills **0**. Fri 6:00 AM PT sweep: **NO TRADE**. Fri 10:00 AM PT sweep: **NO TRADE**. Fri 2:00 PM PT mark: **NO TRADE**. Sat 6:00 AM PT sweep: **NO TRADE**. Sat 10:00 AM PT sweep: **NO TRADE**. Sat 2:00 PM PT mark: **NO TRADE**. Sun 6:00 AM PT sweep: **NO TRADE**. Sun 10:00 AM PT sweep: **NO TRADE**. Sun 2:00 PM PT mark: **NO TRADE**. Mon 6:00 AM PT sweep: **NO TRADE**. Mon 10:00 AM PT sweep: **NO TRADE**. Mon 2:00 PM PT mark: **NO TRADE**. Tue 6:00 AM PT sweep: **NO TRADE**. Tue 10:00 AM PT sweep: **NO TRADE**. Tue 2:00 PM PT mark: **NO TRADE**. Wed 6:00 AM PT sweep: **NO TRADE**. Wed 10:00 AM PT sweep: **NO TRADE**. Wed 2:00 PM PT mark: **NO TRADE**. Thu 6:00 AM PT sweep: **NO TRADE**. Thu 10:00 AM PT sweep: **NO TRADE**. Thu 2:00 PM PT mark: **NO TRADE**. Latest style fill remains Tue momentum-swing SELL 1 NVDA at 134.1699 (t009). Friday Jan 1 is a market holiday; next cash session Monday Jan 4.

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

## Session notes (day-3 mark, 2026-12-17 14:00 PT)

- **NO TRADE.** Cash close is the same chip bounce already logged at 10am (Nasdaq about +4.1%, NVDA 137.77, +11.8%). Micron’s after-close beat (revenue $63.61B, adjusted EPS $39.93, Q2 guide about $68B) sold off about 4–5% after hours — priced in, and MU is outside every sleeve. BTC about $45,910 is the same bounce zone as 10am. Cadence marks only.
- Cadence RTH day fills (15-min ticks, 6:30am–12:45pm PT): c10 **186** · c25 **156** · c100 **821**.
- Fri Dec 18, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. Overnight is a giveback of Thursday’s bounce, not a new break. Nasdaq futures about −0.5% and NVDA premarket about −1.5% after Thursday’s +4% / +12% close. Micron is still about −6% premarket on the same sell-the-news already logged at 2pm; MU is outside every sleeve. Bank of Japan’s hike to 1.5% was expected. BTC live about $44,088, back near the day-2 mark after Thursday’s ~$45,910 print. Not material enough to flag.
- Fri Dec 18, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. Cash session reversed the premarket giveback: SPY 725.87, QQQ 674.77, NVDA 138.86 vs Thursday marks 719.14 / 667.39 / 137.77. Micron still about −6–8% on the same sell-the-news; MU is outside every sleeve. NY Fed Williams said rates likely need to go higher; January hike was already priced and the 10-year is still near 4.98–4.99%. TSLA 390.37 (+3.8%) on a Seaport target lift to $483 from $475 and a California driverless-permit application still under review — momentum-swing already holds 1 share, cash about $15, not a new break. GLD 335.15 vs 339.19 is a modest gold dip, not a defensive rewrite. BTC 45,622 is back near the day-3 mark after the 6am ~$44,088 print. Cadence 10:00 tick already done (tip `926c584`). Not material enough to flag.

## Session notes (day-4 mark, 2026-12-18 14:00 PT)

- **NO TRADE.** Cash close is the same Friday rebound already logged at 10am (Nasdaq +1.92% to 24,888, S&P +1.46%, NVDA 141.22 / +2.5%, TSLA 393.33 / +4.6%). Micron still about −6% on the same sell-the-news; MU is outside every sleeve. Cybersecurity names jumped, but CRWD/PANW/ZS are outside every sleeve. Anthropic’s Nasdaq-100 add is after the bell and outside the books. Williams/Hammack hike talk leaves the already-priced January hike in place; 10-year still near 4.98%. GLD 333.99 (−1.53%) is the same gold dip noted at 10am, not a defensive rewrite. BTC about $45,998 is back near the day-3 mark after the morning dip. Cadence marks only.
- Cadence RTH day fills (15-min ticks, 6:30am–12:45pm PT): c10 **186** · c25 **156** · c100 **819**.
- Sat Dec 19, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. US cash is closed; equity quotes are still Friday’s marks (NVDA 141.22, TSLA 393.33, SPY 727.39). Weekend recaps restate Friday’s three-day rebound, Micron’s sell-the-news, and the already-priced January hike — no new break. Crypto bounced overnight: BTC 47,277, ETH 1,563, SOL 60.26 vs day-4 marks 45,998 / 1,531 / 58.20. Coverage ties the move to short covering after Friday’s dip toward $44k, with no new catalyst; crypto-tilt and baseline already hold BTC/ETH/SOL. Cadence stays RTH-only. Not material enough to flag.
- Sat Dec 19, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. Nothing new since 6am. US cash still closed; equities still Friday marks. Crypto held the same bounce: BTC 47,160, ETH 1,561, SOL 60.17 vs 6am 47,277 / 1,563 / 60.26. Still short-covering after Friday’s dip; no new catalyst. SEC tokenization relief for Equiniti/Bullish is outside the books. Cadence RTH-only. Not material enough to flag.

## Session notes (day-5 mark, 2026-12-19 14:00 PT)

- **NO TRADE.** Weekend recaps restate Friday’s rebound and Micron sell-the-news. Four-state AI lawsuit vs Alphabet/Alibaba is outside the books. Crypto held the Saturday bounce already judged not material at 6am/10am (BTC 47,159, ETH 1,560, SOL 60.37) — still short-covering, no new catalyst. Equity marks are Friday last quotes. Cadence marks only.
- Sun Dec 20, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. US cash closed; equities still Friday marks. IRGC claims four Hormuz tankers on fire Saturday; Reuters could not verify. Oil and equity futures reopen 3:00 PM PT, so there is no public equity quote to trade. Crypto gave back part of Saturday’s bounce (BTC 46,412, ETH 1,529, SOL 60.16 vs day-5 47,159 / 1,560 / 60.37) after an OpenAI elliptic-curve math paper that does not break Bitcoin signatures. Nvidia neocloud KYC rules and Oracle’s Project Jupiter pipeline slip to May 2027 have no Sunday print. Cadence RTH-only. Not material enough to flag. Tip still `dfc9dee`.
- Sun Dec 20, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. Reassessed Saturday’s IRGC claim of four Hormuz tankers on fire: still unverified. Reuters had not confirmed as of Sunday morning; no vessel names, flags, or casualties; no matching UKMTO notice for those four; AFP found no mine strikes in ~200 attack reports. UKMTO’s Sunday warning is a separate Northern Arabian Gulf incident south of Al Faw, Iraq. Oil and equity futures still Friday last (CL=F 80.69, SPY 727.39, NVDA 141.22); CME reopens 3:00 PM PT, so there is no public equity quote to trade. Crypto recovered a bit from 6am (BTC 46,664, ETH 1,546, SOL 60.03) and is still below the day-5 marks. Cadence RTH-only. Not material enough to flag. Official mark tip still `dfc9dee`.

## Session notes (day-6 mark, 2026-12-20 14:00 PT)

- **NO TRADE.** Folded the 2pm news sweep into the official mark. Saturday’s IRGC four-tanker Hormuz claim is still unverified. Sunday IRGC claimed two more tankers hit mines in the western strait; Iran International said there was no independent confirmation. Reuters/UKMTO did confirm a Sunday drone strike on tankers SHT2 and Ophelia 1 at Iraq’s Basra ports, and Basra crude pumping was temporarily halted. That is a real oil headline, but at 2:00 PM PT CME futures were still Friday last (CL=F 80.69, BZ=F 87.80, ES=F 7372) and reopen at 3:00 PM PT, so there was no public equity or oil quote to trade. Crypto faded from Saturday’s bounce (BTC 46,378, ETH 1,536, SOL 59.47 vs day-5 47,159 / 1,560 / 60.37) on the same weekend giveback already logged at 6am/10am. Equity marks are Friday last quotes. Cadence marks only.
- Sun Dec 20, ~3:11 PM PT futures-reopen check: **NO TRADE.** Books unchanged. Not published. CME timestamps advanced to the 3:00 PM PT reopen, but Yahoo still printed Friday settles with no 1-minute bars yet: ES=F 7372, NQ=F 28118.25, CL=F 80.69, BZ=F 87.80, GC=F 3677.9. Cash sleeve quotes still Friday last (SPY 727.39, QQQ 677.90, NVDA 141.22, GLD 333.99, TLT 80.34). Basra drone strike on SHT2/Ophelia 1 remains confirmed; Basra Oil Company later denied that crude exports halted. Saturday and Sunday IRGC Hormuz mine claims still unconfirmed. Crypto live BTC 46,243, ETH 1,536, SOL 59.22. No usable cash quote and no material futures gap. Cadence RTH-only. Official mark tip still `7096ae5`.
- Mon Dec 21, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. Premarket quotes now print: SPY 731.14, QQQ 679.31, NVDA 143.40, TSLA 399.41, ORCL 124.60, GLD 332.11, TLT 80.07 vs Friday 727.39 / 677.90 / 141.22 / 393.33 / 120.46 / 333.99 / 80.34. ES=F 7408 (+0.5%), CL=F 81.75 (+1.3%). Senate unanimously passed chip-export curbs Sunday; House may vote Monday. NVDA is bid anyway (~+1.5–2%), so this is not a sell. UKMTO confirmed a bulk carrier and a tanker hit by projectiles in Hormuz late Sunday; IRGC mine claims still unverified. Basra strike remains confirmed; Basra Oil denied an export halt. Crypto faded: BTC 45,130, ETH 1,489, SOL 57.75 vs day-6 46,378 / 1,536 / 59.47 — weekend giveback plus ETF-outflow tape, no new structural break; sleeves already hold the coins. Cadence RTH-only; 6:00 AM tick skipped as pre-open. Official mark tip still `7096ae5`.
- Mon Dec 21, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. Cash is open: SPY 730.74, QQQ 676.04, NVDA 142.15, TSLA 395.11, ORCL 121.95, GLD 331.62, TLT 79.99 vs Friday 727.39 / 677.90 / 141.22 / 393.33 / 120.46 / 333.99 / 80.34. Open was higher; AI names faded from the open but remain bid vs Friday. House chip-export vote delayed after a procedural error; next session 4:00 PM ET — not a sell while NVDA is still green. UKMTO Hormuz projectile hits and the Basra strike remain the same confirmed Sunday incidents; no new export halt. Oil CL=F 81.28. Crypto extended the fade: BTC 44,819, ETH 1,479, SOL 57.17 vs 6am 45,130 / 1,489 / 57.75 — same ETF-outflow tape, no new structural break; sleeves already hold the coins. Cadence not re-run this turn (10:00 tick already at `140a849`; day fills 45/90/375). Official mark tip still `7096ae5`.

## Session notes (day-7 mark, 2026-12-21 14:00 PT)

- **NO TRADE.** Folded the 2pm news sweep into the official mark. House passed the Export Controls Modernization Act 331–0; it goes to the president. NVDA closed 141.44 (+0.16% vs Friday 141.22), so that is not a sell. IRGC said it would try to break the US naval blockade; oil stayed in the same range and no sleeve holds crude. Crypto live: BTC 44,872, ETH 1,475.97, SOL 57.60 vs day-6 46,378 / 1,536 / 59.47 — the same fade already logged at 6am and 10am, sleeves already hold the coins. Cash close: SPY 731.48, QQQ 677.99, TSLA 391.54, ORCL 120.98, GLD 331.29, TLT 79.98. Cadence RTH already finished (day fills 78/156/650, tip `49f6a42`). No style fills.
- Tue Dec 22, 6:00 AM PT: **TRADE.** Momentum-swing sold 1 NVDA at premarket 134.1699 (t009, notional 134.1699, 6:00:58 AM PT). Cash now 149.6199. Holds TSLA / XLK / ORCL. Overnight the market repriced the chip-export bill that NVDA shrugged off Monday: NVDA premarket 134.17 vs Monday close 141.44 (−5.1%), QQQ 668.77 (−1.4%), XLK 164.27 (−2.6%), NQ=F 27766 (−1.5%), SOXX 139.65 (−5.3%), AMD 476.50 (−5.6%). House 331–0 sent S.6088 to Trump; still unsigned; China warned of countermeasures. Baseline keeps its 1 NVDA as the control arm. Index-only stays in SPY/QQQ/IWM (SPY 727.99, −0.5%). Crypto flat vs the mark (BTC 45,234, ETH 1,472, SOL 57.33). Defensive holds through the risk-off tape (GLD 328.43, TLT 79.86). Oil up hard (CL=F 84.92, +4.0%) on Hormuz/shipping headlines; no sleeve holds crude. Cadence not run (RTH-only; first tick 6:30 AM PT). Official day-7 mark still `88747b2` / $8,294.10 until the 2pm mark.
- Tue Dec 22, 10:00 AM PT: **NO TRADE.** Books unchanged. Cash session is the same chip-export selloff already traded at 6am: NVDA 134.55 (−4.9% vs Monday 141.44), QQQ 665.21 (−1.9%), XLK 163.75 (−2.9%), SPY 725.88 (−0.8%), AMD 467.22 (−7.5%), SOXX 139.02 (−5.8%). S&P cut NVDA to AA− from AA at 9:02 AM PT; shares dipped toward 134 then held near the 6am print, and momentum is already flat NVDA. Baseline keeps control NVDA. Conference Board confidence 92.2 vs ~102 expected is a macro miss; index-only stays in SPY/QQQ/IWM. ORCL 116.57 (−3.6%) is the same AI-spend / OpenAI / Jupiter-pipeline tape already known, not a new print. Trump still has not signed S.6088. Crypto BTC 45,019 / ETH 1,461 / SOL 56.92 vs day-7 44,872 / 1,476 / 57.60 — still rangebound ahead of Wednesday PCE. Defensive holds (GLD 328.50, TLT 79.99, SCHD 34.27). Oil CL=F 84.28 (+3.2%); no crude sleeve. Cadence not re-run (10:00 tick already at `04a8176`; day fills 45/90/375). Official mark still `88747b2` / $8,294.10.

## Session notes (day-8 mark, 2026-12-22 14:00 PT)

- **NO TRADE.** Folded the 2pm news sweep into the official mark. Tuesday style fill remains the 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). Cash close is the same chip-export selloff: Nasdaq −1.08%, S&P −0.42%, NVDA 134.93 (−4.6% vs Monday 141.44), QQQ 669.19, XLK 164.74, SPY 728.70, AMD 475.64, SOXX 140.61. S&P AA− and Conference Board 92.2 were already judged at 10am. Huang’s No Priors chip-rental comments and after-hours NVDA ~135.4–135.7 did not reverse the close; momentum does not rebuy. Trump still has not signed S.6088; veto/MATCH-Act pushback is unsigned-bill risk, not a fill. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. TSLA 392.16 (+0.16%) is flat; ORCL 118.06 (−2.4%) recovered from the 10am 116.57 print on the same AI-spend tape. Crypto squeezed after 10am: BTC 47,979.96, ETH 1,548.45, SOL 61.15 vs day-7 44,872 / 1,475.97 / 57.60 and vs 10am ~45,019 / 1,461 / 56.92 — short covering off ~$44,500, no confirmed catalyst, ETF outflows still the backdrop, Wednesday PCE next. Crypto-tilt and baseline already hold the coins. Defensive holds (GLD 329.68, TLT 79.88, SCHD 34.34, QYLD 16.89). Cadence RTH finished (day fills 78/156/650, trades.length 1112/1189/5550, tip `5ec629f`). No new style fills this pass.
- Wed Dec 23, 6:00 AM PT: **NO TRADE.** Books unchanged. Premarket is a hold tape, not a new break. Headline PCE 3.8% vs 3.7% expected; core 3.4% is a three-year high. Futures barely moved: ES=F 7385.5, NQ=F 27755.75 (−0.2%). Premarket last bars: SPY 728.79, QQQ 667.73, NVDA 134.28, TSLA 389.98, XLK 163.73, ORCL 117.19 vs Tuesday closes 728.70 / 669.19 / 134.93 / 392.16 / 164.74 / 118.06. Trump told the WSJ the chip bill could drive stocks down and “likely cause a large-scale trade war”; still unsigned, next signing window 4:00 PM ET. Momentum stays flat NVDA and does not rebuy on veto talk while NVDA is still near Tuesday’s −4.6% close. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. China rare-earth retaliation talk lifted MP/USAR; those names are outside every sleeve. Oil CL=F 82.00 (−2.8%) after Trump said no immediate Iran action; no crude sleeve. Crypto gave back the Tuesday squeeze: BTC 46,880, ETH 1,507, SOL 58.58 vs Day-8 47,980 / 1,548 / 61.15 after an overnight Anthropic quantum-notes spike toward $49k. Sleeves already hold the coins. Defensive holds (GLD 327.41, TLT 79.91). Cadence not run (RTH-only; first tick 6:30 AM PT). Official mark stays Day-8 `$8,303.01` / `6a22a65`.
- Wed Dec 23, 10:00 AM PT: **NO TRADE.** Books unchanged. Cash session is a hold tape after the 6am PCE print. Live quotes ~10:01 AM PT: SPY 731.41, QQQ 673.92, IWM 265.62, NVDA 138.46, TSLA 394.18, XLK 165.47, ORCL 117.49 vs Tuesday closes 728.70 / 669.19 / 265.58 / 134.93 / 392.16 / 164.74 / 118.06. NVDA recovered about +2.6% from Tuesday’s −4.6% close on dip-buying and Trump’s still-unsigned chip bill; that is a partial bounce, not a new break. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL) and does not rebuy while S.6088 is unsigned and the original sell thesis is still live. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. New home sales 562k vs ~650k expected is a housing miss; no sleeve holds homebuilders. Rare-earth names (MP/USAR) jumped on China retaliation talk; those names are outside every sleeve. SpaceX Starship and Anthropic equity pops are outside the books. Unconfirmed SpaceX–NVDA 2027 chip-buy chatter is not a fill. Oil CL=F 81.32 (−3.6% vs 84.34); no crude sleeve. Crypto is flat vs 6am: BTC 46,882, ETH 1,513, SOL 59.09 vs 6am 46,880 / 1,507 / 58.58 and vs Day-8 47,980 / 1,548 / 61.15. Sleeves already hold the coins. Defensive holds (GLD 330.43, TLT 79.74, SCHD 34.48, QYLD 16.99). Cadence not re-run (10:00 tick already at `35de4d7`; day fills 45/90/375; trades.length 1220/1279/6017). Official mark stays Day-8 `$8,303.01` / `6a22a65`.

## Session notes (day-9 mark, 2026-12-23 14:00 PT)

- **NO TRADE.** Folded the 2pm news sweep into the official mark. Wednesday style books stayed unchanged after the 6am and 10am NO TRADE sweeps. Latest style fill remains Tuesday’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). Cash close: S&P 500 +0.82% to 7,378.44, Nasdaq +1.14% to 25,028.96, Dow +0.65%. Sleeve marks: SPY 734.44, QQQ 677.26, IWM 266.77, NVDA 140.81 (+4.4% vs Tuesday 134.93), TSLA 394.02, XLK 166.81, ORCL 117.82, GLD 331.31, TLT 79.89, SCHD 34.51, QYLD 17.02. NVDA recouped most of Tuesday’s chip-export selloff on dip-buying and Trump’s continued hesitation; S.6088 is still unsigned after the 4:00 PM ET farm-bill signing window. That rebound is the same bounce already judged incomplete at 10am, now more complete, and it does not reverse the Tuesday sale while the bill is still on the desk. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL) and does not rebuy. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. After the cash close (~1:03–1:05 PM PT), Bessent and Greer announced a six-month extension of the Busan trade truce to July 10, 2027. That is a new US-China headline, but it is the tariff/rare-earth truce, not a resolution of the chip-export bill, and it is not a fill. Hot PCE (headline 3.8%, core 3.4%) and the priced January hike were already logged at 6am. Crypto live ~2:01 PM PT: BTC 46,934.83, ETH 1,519.41, SOL 58.88 vs Day-8 47,979.96 / 1,548.45 / 61.15 and vs 10am 46,882 / 1,513 / 59.09 — still the PCE giveback, no new structural break; sleeves already hold the coins. Defensive holds. Cadence RTH finished (day fills 78/156/650, trades.length 1295/1345/6363, tip `3ce3c89`). No new style fills this pass.
- Thu Dec 24, 6:00 AM PT: **NO TRADE.** Books unchanged. Christmas Eve: NYSE/Nasdaq close early at 1:00 PM ET (10:00 AM PT); Friday is shut. Premarket is a modest lift on Wednesday’s already-logged Busan truce extension, not a new break. Futures ~6:00 AM PT: ES=F 7463.75 (+0.3%), NQ=F 28226.5 (+0.3%). Premarket ~8:44–9:01 AM ET: SPY 736.75, QQQ 679.40, IWM 267.71, NVDA 139.97 (−0.6%), TSLA 397.72, XLK 167.28, ORCL 120.02, GLD 333.55, TLT 79.78, SCHD 34.58, QYLD 17.04 vs Wednesday closes 734.44 / 677.26 / 266.77 / 140.81 / 394.02 / 166.81 / 117.82 / 331.31 / 79.89 / 34.51 / 17.02. S.6088 is still unsigned; Trump’s veto/trade-war comments were already logged Wednesday. NVDA’s −0.6% giveback after Wednesday’s +4.4% close, plus CBS chip-smuggling scrutiny and unconfirmed NYT SpaceX $250B 2027 chip-buy chatter, is not a rebuy and not a new sell. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). TSLA +0.9% on the first Cybercab retail delivery and ORCL +1.9% are modest bids; momentum already holds those names. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. Rare-earth names (MP/USAR) fell after Wednesday’s surge; those names are outside every sleeve. Oil CL=F 80.51 (−1.0%) as Trump still signals no immediate Iran strike; Houthi claims on Saudi energy sites did not reverse the slide; no crude sleeve. Gold GC=F 3659 (+1.1%); defensive holds. Crypto live ~6:02 AM PT: BTC 48,505, ETH 1,564.50, SOL 60.45 vs Day-9 46,934.83 / 1,519.41 / 58.88 — a bounce toward $48–50k on the same Anthropic quantum-notes tape, with ETF outflows still the backdrop and a Christmas Deribit expiry ahead; sleeves already hold the coins. Cadence not run (RTH-only; first tick 6:30 AM PT). Official mark stays Day-9 `$8,330.25` / `c0e5839`.
- Thu Dec 24, 10:00 AM PT: **NO TRADE.** Books unchanged. Christmas Eve cash close (1:00 PM ET / 10:00 AM PT). Early-close prints ~10:00 AM PT: SPY 740.21, QQQ 680.84, IWM 268.15, NVDA 141.83 (+0.7%), TSLA 393.52, XLK 167.56, ORCL 119.97, GLD 332.45, TLT 79.67, SCHD 34.82, QYLD 17.08 vs Wednesday 734.44 / 677.26 / 266.77 / 140.81 / 394.02 / 166.81 / 117.82 / 331.31 / 79.89 / 34.51 / 17.02. Tape is a Santa-rally lift (S&P about +0.7–0.8%) on Wednesday’s already-logged Busan truce extension, not a new break. New vs 6am: Trump told NBC at 12:38 PM ET that he will sign S.6088 and will not veto it; the bill is still unsigned. NVDA finished green anyway, so that confirmation is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). AMD 481.10 (−1.3%) and SOXX 141.76 (−1.0%) lagged; AMD is in the momentum universe but not held, and the lag is not a fill. Delaware magistrate sided with NVDA on a China-licensing books request; shares were already bid. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. TSLA −0.1% after the Cybercab delivery already logged at 6am; ORCL +1.8% on a 41k-layoff report — momentum already holds both. Oil CL=F 80.72 (−0.7%); no crude sleeve. Gold GC=F 3643 (+0.7%); defensive holds. Crypto live ~10:00 AM PT: BTC 49,514, ETH 1,570, SOL 61.06 vs Day-9 46,934.83 / 1,519.41 / 58.88 and vs 6am 48,505 / 1,564.50 / 60.45 — continuation of the same bounce toward $50k ahead of the Christmas Deribit expiry; sleeves already hold the coins. Cadence RTH finished (day fills 42/84/350, trades.length 1395/1429/6800, tip `60bcf50`). Official mark stays Day-9 `$8,330.25` / `c0e5839` until the 2:00 PM PT mark.

## Session notes (day-10 mark, 2026-12-24 14:00 PT)

- **NO TRADE.** Folded the 2pm news sweep into the official mark. Thursday style books stayed unchanged after the 6am and 10am NO TRADE sweeps. Latest style fill remains Tuesday’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). Christmas Eve early close: S&P 500 +0.71% to 7,430.93, Nasdaq +0.63% to 25,187.15, Dow +0.86% to 50,539.15. Sleeve marks: SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83 (+0.72% vs Wednesday 140.81), TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08. Trump told NBC he will sign S.6088 and will not veto; the bill is still unsigned at 2pm. NVDA closed green and slipped only to about 140.86 after hours, so that confirmation is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. AMD 481.10 (−1.3%) and SOXX 141.76 (−1.0%) lagged into the close; AMD is in the momentum universe but not held. China restated countermeasure threats; that is unsigned-bill risk, not a fill. Crypto live ~2:01 PM PT: BTC 48,574.28, ETH 1,548.24, SOL 60.40 vs Day-9 46,934.83 / 1,519.41 / 58.88 and vs 10am 49,514 / 1,570 / 61.06 — the bounce held after a fade from the 10am print, still ahead of Friday’s Deribit expiry; sleeves already hold the coins. Defensive holds. Cadence RTH finished (day fills 42/84/350, trades.length 1395/1429/6800, tip `60bcf50`). No new style fills this pass.
- Fri Dec 25, 6:00 AM PT: **NO TRADE.** Books unchanged. Christmas Day: NYSE/Nasdaq shut; next cash session Monday Dec 28. Equity quotes are still Thursday’s early close (SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83, TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08); NVDA’s last AH print was ~140.86 Thursday evening. No live US equity quote, so no equity fill. S.6088 is still unsigned: Trump said Thursday evening he would read it overnight and sign it, but Friday coverage still uses future tense and the enrolled bill remains awaiting signature. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. China restated countermeasure talk Friday; unsigned-bill risk, not a fill. Crypto live ~6:00 AM PT: BTC 49,737.37, ETH 1,587.94, SOL 61.57 vs Day-10 48,574.28 / 1,548.24 / 60.40 — BTC tagged ~$50k overnight after Deribit settled the Christmas expiry at $49,697; sleeves already hold the coins, and a holiday bounce through a round number is not a new structural break. Defensive holds. Cadence not run (holiday; next RTH Monday 6:30 AM PT). Official mark stays Day-10 `$8,406.43` / `e6da5c4`.
- Fri Dec 25, 10:00 AM PT: **NO TRADE.** Books unchanged. Christmas Day cash still shut. Equity quotes remain Thursday’s early close (SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83, TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08). No live US equity quote, so no equity fill. S.6088 is still unsigned: White House briefings still list the Dec 23 farm bill as the latest signing, Congress-tracking records still show Presented to President on Dec 21, and Friday coverage through late morning ET found no signing. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. China’s Commerce Ministry restated “resolute countermeasures” Friday and Asian cash that stayed open slipped (Nikkei −0.6%, Shanghai about −0.4% to −0.8%); unsigned-bill risk, not a fill. Crypto live ~10:01 AM PT: BTC 49,390.25, ETH 1,570.74, SOL 60.85 vs 6am 49,737.37 / 1,587.94 / 61.57 and vs Day-10 48,574.28 / 1,548.24 / 60.40 — BTC tagged about $50.6k–$50.9k after the Deribit settle, then faded back through $50k in thin holiday trade; sleeves already hold the coins, and a round-trip through a round number is not a new structural break. Defensive holds. Cadence not run (holiday; next RTH Monday 6:30 AM PT). Official mark stays Day-10 `$8,406.43` / `e6da5c4`.

## Session notes (day-11 mark, 2026-12-25 14:00 PT)

- **NO TRADE.** Folded the 2pm news sweep into the official mark. Friday style books stayed unchanged after the 6am and 10am NO TRADE sweeps. Latest style fill remains Tuesday’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). Christmas Day: NYSE/Nasdaq shut. Equity marks are Thursday’s early close: SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83, TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08. No live US equity quote, so no equity fill. S.6088 is still unsigned at 2pm: White House briefings still list the Dec 23 farm bill as the latest signing, and tracking records still show Presented to President on Dec 21. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. China’s Friday countermeasure talk and the thin Asia slip already logged at 10am remain unsigned-bill risk, not a fill. Crypto live ~2:00 PM PT: BTC 49,767.92, ETH 1,585.40, SOL 61.18 vs Day-10 48,574.28 / 1,548.24 / 60.40 and vs 10am 49,390.25 / 1,570.74 / 60.85 — recovered from the 10am fade after tagging about $50.6k–$50.9k; sleeves already hold the coins, and a holiday round-trip through a round number is not a new structural break. Defensive holds. Cadence not run (holiday; Friday fills 0; next RTH Monday 6:30 AM PT). No new style fills this pass.
- Sat Dec 26, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. Weekend after Christmas: NYSE/Nasdaq shut; next cash session Monday Dec 28. Equity quotes are still Thursday’s early close (SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83, TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08). CME futures still Thursday last (ES=F 7494.25, NQ=F 28272.5, GC=F 3646.7, CL=F 80.93). No live US equity quote, so no equity fill. Weekend recaps restate Thursday’s Santa-rally close (S&P +0.71% to 7,430.93), the already-logged Busan truce extension, Wednesday’s PCE (headline 3.8%, core 3.4%), and the 10-year finishing the week at 5.04%. S.6088 is still unsigned: Congress.gov still shows Presented to President on Dec 21, and White House briefings still list the Dec 23 farm bill as the latest signing. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. Recycled NVDA/ORCL Vera Rubin copy and the November Microsoft–Oracle GPU-lease wind-down (already confirmed on Oracle’s Dec 14 call) are not new prints. UKMTO’s Friday-evening tanker strike northeast of Jubail is an oil headline; no sleeve holds crude, and futures have no new print. Crypto live ~6:00 AM PT: BTC 49,398.69, ETH 1,576.87, SOL 60.19 vs Day-11 49,767.92 / 1,585.40 / 61.18 — a modest weekend fade after Friday’s $50k tag. Coinbase confirmed a Friday deposit-processing bug that took corporate cash; the company said customer funds were safe. Analyst tallies of ~$80–86m were not confirmed by Coinbase. Sleeves already hold the coins, and a <2% fade is not a new structural break. Defensive holds. Cadence not run (weekend; next RTH Monday 6:30 AM PT). Official mark stays Day-11 `$8,430.87` / `d04c940`.
- Sat Dec 26, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. Nothing material since 6am. US cash still shut; equity quotes remain Thursday’s early close (SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83, TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08). CME futures still Thursday last. No live US equity quote, so no equity fill. S.6088 is still unsigned: Congress.gov still shows Presented to President on Dec 21, White House briefings still list the Dec 23 farm bill as the latest signing, and Saturday coverage still treats the bill as not law. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. New vs 6am: Kataib Hezbollah warned residents near the US embassy in Baghdad and Iraq tightened capital security; a US warship sighting off Cuba was already filmed Dec 24. Those are geopolitical headlines with no live equity or oil quote, and no sleeve holds crude. Tesla FSD v15.2 / Grok voice control and a UK household-energy launch are product notes; momentum already holds TSLA, and there is no live TSLA quote. Saturday Oracle copy restates the April Gulf shrapnel incident and the Dec 15 $13.3bn China-contract refunds — not a new print. Micron’s rare-earth program is outside every sleeve. Crypto live ~10:00 AM PT: BTC 49,366.22, ETH 1,577.66, SOL 60.06 vs 6am 49,398.69 / 1,576.87 / 60.19 and vs Day-11 49,767.92 / 1,585.40 / 61.18 — flat vs the morning print after the overnight dip toward $48.7k that had already bounced before 6am. Bybit froze about $604k of USDC tied to Friday’s Coinbase corporate-cash bug; customer funds remain reported safe. Sleeves already hold the coins. Defensive holds. Cadence not run (weekend; next RTH Monday 6:30 AM PT). Official mark stays Day-11 `$8,430.87` / `d04c940`.

## Session notes (day-18 mark, 2027-01-01 14:00 PT)

- **NO TRADE.** Folded the 2pm news sweep into the official mark. Friday style books stayed unchanged after the 6am and 10am NO TRADE sweeps. Latest style fill remains Tuesday Dec 22’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). New Year’s Day: NYSE/Nasdaq shut; next cash session Monday Jan 4. Equity marks are Thursday’s cash close: SPY 723.41, QQQ 662.52, IWM 259.94, NVDA 134.85, TSLA 389.99, XLK 162.99, ORCL 111.04, GLD 326.88, TLT 77.79, SCHD 34.52, QYLD 16.45. CME futures still Thursday last (ES=F 7306, NQ=F 27471, CL=F 80.64, GC=F 3588.9; asOf 2026-12-31 21:59 UTC). No live US equity quote, so no equity fill. Holiday recaps still restate Thursday’s fourth down day. Trump still has not decided on Iran strikes. S.6088 is still unsigned and not marked law: Congress.gov still Latest Action 12/21/2026 Presented to President / status To President, with no Became Law action; White House briefings still list the Dec 31 post of 7 bills signed Dec 30 (H.R. 1628, H.R. 2001, H.R. 5182, H.R. 7273, H.R. 8730, H.R. 11424, S. 257), and that list does not include S.6088. Some Jan 1 commentary treats the bill as already law; a Warren statement said it is set to become law without a signature at 12:00 AM ET Saturday Jan 2. At 2:00 PM PT Friday the tenth day is still running, and official records have not marked enactment. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. China still restates countermeasures; no named rare-earth ban. No crude sleeve. Crypto live ~2:00 PM PT: BTC 47,778.05, ETH 1,568.35, SOL 59.37 vs Day-17 49,391.51 / 1,596.39 / 59.90 and vs 10am 49,134.54 / 1,617.19 / 60.89 — BTC slipped about −3.3% vs the Day-17 mark on thin holiday volume, still on the same Iran/oil and ETF-outflow tape, toward crypto.news’ $47,700–$48,000 support near last week’s $47,678 low. Sleeves already hold the coins, and that fade is not a new structural break. Defensive holds. Cadence not run (holiday; Friday fills 0; ledgers 2143/2053/10085). No new style fills this pass.

## Marks at day-18 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-17 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,020.77 | +2.08% | −0.18% |
| index-only | style | $1,021.67 | +2.17% | 0.00% |
| momentum-swing | style | $1,083.90 | +8.39% | 0.00% |
| crypto-tilt | style | $1,037.10 | +3.71% | −2.20% |
| defensive | style | $971.66 | −2.83% | 0.00% |
| cadence-10 | cadence | $1,026.56 | +2.66% | 0.00% |
| cadence-25 | cadence | $1,028.17 | +2.82% | 0.00% |
| cadence-100 | cadence | $1,027.04 | +2.70% | 0.00% |

**Combined NAV (8 sleeves):** $8,216.88 (+2.71% vs $8,000). Prior combined mark (day-17) was $8,242.07. Day change about −0.31% / −$25.19. Unrounded sleeve sum is $8,216.8813; displayed 2-decimal NAVs sum to $8,216.87.

## Key marks used (day-18 14:00 PT)

Equity prints are Thursday’s cash close (21:00 UTC / 1:00 PM PT; ORCL 21:03 UTC). Crypto is the live print near 2:00 PM PT (22:00 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 723.41 |
| QQQ | 662.52 |
| IWM | 259.94 |
| NVDA | 134.85 |
| TSLA | 389.99 |
| XLK | 162.99 |
| ORCL | 111.04 |
| GLD | 326.88 |
| TLT | 77.79 |
| SCHD | 34.52 |
| QYLD | 16.45 |
| BTC-USD | 47778.05 |
| ETH-USD | 1568.35 |
| SOL-USD | 59.37 |

## Session notes (day-17 mark, 2026-12-31 14:00 PT)

- Fri Jan 1, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. New Year’s Day: NYSE/Nasdaq still shut; next cash session Monday Jan 4. Equity quotes remain Thursday’s cash close (SPY 723.41, QQQ 662.52, IWM 259.94, NVDA 134.85, TSLA 389.99, XLK 162.99, ORCL 111.04, GLD 326.88, TLT 77.79, SCHD 34.52, QYLD 16.45; asOf 2026-12-31 21:00 UTC). CME futures still Thursday last (ES=F 7306, NQ=F 27471, CL=F 80.64, GC=F 3588.9; asOf 2026-12-31 21:59 UTC). No live US equity quote, so no equity fill. Nothing material since 6am. Holiday recaps still restate Thursday’s fourth down day. Trump still has not decided on Iran strikes; Jerusalem Post “within days” copy is Thursday’s report. S.6088 is still unsigned and not marked law: Congress.gov still Latest Action 12/21/2026 Presented to President / status To President, with no Became Law action; White House briefings still list the Dec 31 post of 7 bills signed Dec 30 (H.R. 1628, H.R. 2001, H.R. 5182, H.R. 7273, H.R. 8730, H.R. 11424, S. 257), and that list does not include S.6088. Clash Report at 9:46 AM PT still said congressional records listed the bill as awaiting presidential action on Friday, the final day of the 10-day window. Some Jan 1 commentary treats the clock as already expired and the bill as law; other notes say the tenth day runs through the end of Friday and Federal Register practice dated July unsigned laws to the following day. Official records have not marked enactment. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. China still restates countermeasures; Outlook India’s rare-earth-ban framing remains unconfirmed as a named ban. No crude sleeve. Crypto live ~10:00 AM PT: BTC 49,134.54, ETH 1,617.19, SOL 60.89 vs 6am 49,502.49 / 1,621 / 60.97 and vs Day-17 49,391.51 / 1,596.39 / 59.90 — a modest holiday fade after the morning bounce; sleeves already hold the coins, and that fade is not a new structural break. Defensive holds. Cadence not run (holiday; Friday fills 0; ledgers 2143/2053/10085). Official mark stays Day-17 `$8,242.07` / `37d4a37`.
- Fri Jan 1, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. New Year’s Day: NYSE/Nasdaq shut; next cash session Monday Jan 4. Equity quotes are still Thursday’s cash close (SPY 723.41, QQQ 662.52, IWM 259.94, NVDA 134.85, TSLA 389.99, XLK 162.99, ORCL 111.04, GLD 326.88, TLT 77.79, SCHD 34.52, QYLD 16.45). CME futures still Thursday last (ES=F 7306, NQ=F 27471, CL=F 80.64, GC=F 3588.9; asOf 2026-12-31 21:59 UTC). No live US equity quote, so no equity fill. Holiday recaps restate Thursday’s fourth down day (S&P −0.90% to 7,265.61, Nasdaq −0.96% to 24,493.17) on Iran-strike oil, 10-year ~5.20%, and AI/tech weakness. Trump still said Thursday that no Iran-strike decision had been made. S.6088 is still unsigned: Congress.gov still Presented Dec 21 / status To President, with no Became Law action; White House briefings still list the Dec 31 post of 7 bills signed Dec 30, and that list does not include S.6088. Some Jan 1 commentary treats the 10-day clock as expiring today without a signature; official records have not yet marked enactment. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. China still restates countermeasures and Reuters’ Dec 23 rare-earth curb report remains unconfirmed as a named ban. No crude sleeve. Crypto live ~6:00 AM PT: BTC 49,502.49, ETH 1,621, SOL 60.97 vs Day-17 49,391.51 / 1,596.39 / 59.90 — a modest holiday bounce after Thursday’s fade under $50k; sleeves already hold the coins, and that bounce is not a new structural break. Defensive holds. Cadence not run (holiday; Friday fills 0; ledgers 2143/2053/10085). Official mark stays Day-17 `$8,242.07` / `37d4a37`.



- **NO TRADE.** Folded the 2pm news sweep into the official mark. Thursday style books stayed unchanged after the 6am and 10am NO TRADE sweeps. Latest style fill remains Tuesday Dec 22’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). US cash closed. Official closes: SPY 723.41, QQQ 662.52, IWM 259.94, NVDA 134.85, TSLA 389.99, XLK 162.99, ORCL 111.04, GLD 326.88, TLT 77.79, SCHD 34.52, QYLD 16.45 vs Wednesday 729.61 / 669.63 / 262.45 / 136.67 / 387.54 / 165.25 / 113.42 / 322.23 / 79.17 / 34.71 / 16.53. S&P −0.90% to 7,265.61; Nasdaq −0.96% to 24,493.17; Dow −0.88% to 49,520.78. Fourth straight down day on Iran-strike oil (NYT report Trump is weighing new strikes; no decision), 10-year ~5.20%, and AI/tech weakness. NVDA closed 134.85 (−1.33% vs Wednesday 136.67), near the 10am 134.44 print and the Dec 22 sell 134.1699. That close does not change the 6am/10am judgment: momentum is already flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL) and does not rebuy. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. TSLA 389.99 (+0.63%) is a modest bid; momentum already holds 1 share. ORCL 111.04 (−2.10%) and XLK 162.99 (−1.37%) remain the same AI tape, not a new exit. S.6088 is still unsigned and not yet law: Congress.gov still Presented Dec 21 / status To President; White House Dec 31 list of 7 bills signed Dec 30 (H.R. 1628, H.R. 2001, H.R. 5182, H.R. 7273, H.R. 8730, H.R. 11424, S. 257) does not include S.6088; coverage still treats enactment as Jan 1 without a signature. Friday Jan 1 is a market holiday (NYSE/Nasdaq shut); next cash session Monday Jan 4. Copper-tariff miners and airlines are outside every sleeve. No crude sleeve. GLD 326.88 (+1.44%) is the Iran/gold bid and TLT 77.79 (−1.74%) is the yield dip — mixed defensive tape, not a rewrite. Crypto live ~2:02 PM PT: BTC 49,391.51, ETH 1,596.39, SOL 59.90 vs Day-16 48,779.74 / 1,565.74 / 59.00 and vs 10am 49,100 / 1,581 / 59.35 — modest bounce after the morning fade under $50k; sleeves already hold the coins. Defensive holds. Cadence not run this pass (RTH done; Thursday fills 182/156/823; last tick `52a149c`; trades.length 2143/2053/10085). No new style fills this pass.

## Marks at day-17 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-16 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,022.63 | +2.26% | −0.09% |
| index-only | style | $1,021.67 | +2.17% | −0.91% |
| momentum-swing | style | $1,083.90 | +8.39% | −0.68% |
| crypto-tilt | style | $1,060.43 | +6.04% | +1.43% |
| defensive | style | $971.66 | −2.83% | −0.26% |
| cadence-10 | cadence | $1,026.56 | +2.66% | −0.96% |
| cadence-25 | cadence | $1,028.17 | +2.82% | −0.85% |
| cadence-100 | cadence | $1,027.04 | +2.70% | −0.85% |

**Combined NAV (8 sleeves):** $8,242.07 (+3.03% vs $8,000). Prior combined mark (day-16) was $8,275.01. Day change about −0.40% / −$32.94. Unrounded sleeve sum is $8,242.0689; displayed 2-decimal NAVs sum to $8,242.06.

## Key marks used (day-17 14:00 PT)

Equity prints are Thursday’s cash close (21:00 UTC / 1:00 PM PT; ORCL 21:03 UTC). Crypto is the live print near 2:00 PM PT (22:02 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 723.41 |
| QQQ | 662.52 |
| IWM | 259.94 |
| NVDA | 134.85 |
| TSLA | 389.99 |
| XLK | 162.99 |
| ORCL | 111.04 |
| GLD | 326.88 |
| TLT | 77.79 |
| SCHD | 34.52 |
| QYLD | 16.45 |
| BTC-USD | 49391.51 |
| ETH-USD | 1596.39 |
| SOL-USD | 59.90 |

## Session notes (day-16 mark, 2026-12-30 14:00 PT)

- Thu Dec 31, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. Cash live ~10:01 AM PT: SPY 720.16, QQQ 658.69, IWM 258.52, NVDA 134.44, TSLA 386.22, XLK 162.22, ORCL 109.89, GLD 327.51, TLT 78.06, SCHD 34.41, QYLD 16.37 vs Wednesday closes 729.61 / 669.63 / 262.45 / 136.67 / 387.54 / 165.25 / 113.42 / 322.23 / 79.17 / 34.71 / 16.53 and vs 6am 727.82 / 667.33 / 261.50 / 135.30 / 386.56 / 164.53 / 112.44 / 327.00 / 78.51 / 34.72 / 16.52. ES=F 7300.25 (−1.2%), NQ=F 27394 (−1.5%), CL=F 80.94 (+6.0%). Cash tape is a fourth down day: Motley Fool midday ~11:31 AM ET had S&P −1.17% to 7,246 and Nasdaq −1.41% to 24,380, on Iran-strike oil, hawkish hike bets, and AI worry. NVDA 134.44 is about −1.6% vs Wednesday 136.67 and sits near the Dec 22 sell print 134.1699; that proximity is not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL) and does not rebuy. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. TSLA −0.3% is flat; XLK −1.8% is the same tech fade. ORCL −3.1% extends the Broadcom/OpenAI financing and AI-spend tape already known; not a new exit. S.6088 is still unsigned and not yet law: Congress.gov still Presented Dec 21 / status To President; White House Dec 31 list of 7 bills signed Dec 30 (H.R. 1628, H.R. 2001, H.R. 5182, H.R. 7273, H.R. 8730, H.R. 11424, S. 257) does not include S.6088; coverage still treats enactment as Jan 1 without a signature. Oil is still the same NYT Iran-strike report from the 6am sweep (no decision yet); CNBC later printed WTI ~$81.47 / +6.7% by 10:12 AM ET. No crude sleeve. 10-year ~5.19%; TLT 78.06 is a yield dip and GLD 327.51 is the same Iran/gold bid — mixed defensive tape, not a rewrite. Copper-tariff miners, airlines, and Chevron remain outside every sleeve. Crypto live ~10:01 AM PT: BTC 49,100, ETH 1,581, SOL 59.35 vs 6am 50,926.64 / 1,640.17 / 62.70 and vs Day-16 48,779.74 / 1,565.74 / 59.00 — BTC slipped back under $50k after the morning recross; sleeves already hold the coins, and that fade is not a new structural break. Defensive holds. Cadence not re-run (10:00 tick already at `4a220c5`; trades.length 2064/1987/9737). Official mark stays Day-16 `$8,275.01` / `7f2a475`.
- Thu Dec 31, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. New Year’s Eve: NYSE/Nasdaq are open for a full cash session 9:30 AM–4:00 PM ET (6:30 AM–1:00 PM PT); first RTH cadence slice is 6:30 AM PT. Bond market closes early at 2:00 PM ET. Friday Jan 1 is shut. Premarket last bars ~6:00–6:01 AM PT: SPY 727.82, QQQ 667.33, IWM 261.50, NVDA 135.30, TSLA 386.56, XLK 164.53, ORCL 112.44, GLD 327.00, TLT 78.51, SCHD 34.72, QYLD 16.52 vs Wednesday closes 729.61 / 669.63 / 262.45 / 136.67 / 387.54 / 165.25 / 113.42 / 322.23 / 79.17 / 34.71 / 16.53. Yahoo futures ~5:04 AM PT: ES=F 7349.25 (−0.57%), NQ=F 27601.5 (−0.78%), CL=F 80.71 (+5.7%), GC=F 3564 (+0.9%). Overnight is a modest risk-off continuation of Wednesday’s third down day, now with oil up on a New York Times report that Trump is weighing new Iran strikes (no decision yet). NVDA 135.30 is about −1.0% vs Wednesday 136.67, milder than Dec 22’s −5.1% sell. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL) and does not rebuy. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. TSLA −0.3%, XLK −0.4%, and ORCL −0.9% are the same AI/risk-off tape, not a new exit. S.6088 is still unsigned and not yet law: Congress.gov still Presented Dec 21 / status To President; White House Dec 30 lists of 103 and 65 signed bills do not include S.6088; coverage still treats enactment as Jan 1 without a signature. Jobless claims 188k vs 190k expected are in line. 10-year ~5.14%; TLT 78.51 is a yield dip and GLD 327.00 is an Iran/gold bid — mixed defensive tape, not a rewrite. Copper-tariff miners, airlines, and Chevron are outside every sleeve. No crude sleeve. Crypto live ~6:01 AM PT: BTC 50,926.64, ETH 1,640.17, SOL 62.70 vs Day-16 48,779.74 / 1,565.74 / 59.00 — BTC recrossed $50k on short covering and quantum-proofing chatter; sleeves already hold the coins, and that bounce is not a new structural break. Defensive holds. Cadence not run (RTH-only; first tick 6:30 AM PT; ledgers 1961/1897/9262). Official mark stays Day-16 `$8,275.01` / `7f2a475`.
- **NO TRADE.** Folded the 2pm news sweep into the official mark. Wednesday style books stayed unchanged after the 6am and late 10am NO TRADE sweeps. Latest style fill remains Tuesday Dec 22’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). US cash closed. Official closes: SPY 729.61, QQQ 669.63, IWM 262.45, NVDA 136.67, TSLA 387.54, XLK 165.25, ORCL 113.42, GLD 322.23, TLT 79.17, SCHD 34.71, QYLD 16.53 vs Tuesday 736.27 / 674.72 / 266.58 / 140.11 / 384.24 / 166.30 / 115.26 / 324.24 / 79.45 / 34.97 / 17.05. S&P −0.84% to 7,331.44; Nasdaq −0.83% to 24,729.82; Dow −0.98% to 49,962.51. Third straight down day on AI/tech weakness and hawkish Fed December minutes (almost all participants judged further hikes likely appropriate). NVDA closed 136.67 (−2.46% vs Tuesday 140.11), near the late-10am 135.72 print. That close does not change the 6am/10am judgment: momentum is already flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL) and does not rebuy. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. TSLA 387.54 (+0.86%) is a modest bid; momentum already holds 1 share. ORCL 113.42 (−1.60%) and XLK 165.25 (−0.63%) remain the same AI tape, not a new exit. After-hours prints were quiet (NVDA ~136.12–136.44, TSLA ~387.15–387.55, ORCL ~113.27–113.29). S.6088 is still unsigned and not yet law: Congress.gov still Presented Dec 21 / status To President; White House posted 103 bills signed Dec 30 and that list does not include S.6088; coverage still treats enactment as Jan 1 without a signature. SpaceX −2% on the Anthropic/Grok report, Alphabet’s Gemini follow-through, and the cybersecurity rally (CRWD/PANW) are outside every sleeve. China still restates countermeasures; no named rare-earth ban. Cuba still has not retaliated militarily. 10-year ~5.06%; TLT 79.17 is a modest yield dip, not a defensive rewrite. GLD 322.23 (−0.62%) is the same higher-yield tape, not a rewrite. Oil CL=F 77.07; no crude sleeve. Crypto live ~2:01 PM PT: BTC 48,779.74, ETH 1,565.74, SOL 59.00 vs Day-15 48,086.47 / 1,538.70 / 59.30 and vs late 10am 48,252 / 1,555 / 58.60 — modest bounce after the Fed-minutes dip; sleeves already hold the coins. Defensive holds. Cadence not run this pass (RTH done; Wednesday fills 187/156/810; last tick `68a49ac`; trades.length 1961/1897/9262). No new style fills this pass.

## Marks at day-16 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-15 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,023.59 | +2.36% | −0.85% |
| index-only | style | $1,031.07 | +3.11% | −0.93% |
| momentum-swing | style | $1,091.27 | +9.13% | −0.30% |
| crypto-tilt | style | $1,045.49 | +4.55% | +1.11% |
| defensive | style | $974.23 | −2.58% | −0.85% |
| cadence-10 | cadence | $1,036.49 | +3.65% | −1.21% |
| cadence-25 | cadence | $1,036.99 | +3.70% | −0.91% |
| cadence-100 | cadence | $1,035.88 | +3.59% | −0.91% |

**Combined NAV (8 sleeves):** $8,275.01 (+3.44% vs $8,000). Prior combined mark (day-15) was $8,325.32. Day change about −0.60% / −$50.31. Sleeve sum of displayed NAVs matches $8,275.01.

## Key marks used (day-16 14:00 PT)

Equity prints are Wednesday’s cash close (21:00 UTC / 1:00 PM PT; ORCL 21:04 UTC). Crypto is the live print near 2:00 PM PT (22:01 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 729.61 |
| QQQ | 669.63 |
| IWM | 262.45 |
| NVDA | 136.67 |
| TSLA | 387.54 |
| XLK | 165.25 |
| ORCL | 113.42 |
| GLD | 322.23 |
| TLT | 79.17 |
| SCHD | 34.71 |
| QYLD | 16.53 |
| BTC-USD | 48779.74 |
| ETH-USD | 1565.74 |
| SOL-USD | 59.00 |

## Session notes (day-15 mark, 2026-12-29 14:00 PT)

- Wed Dec 30, 10:00 AM PT (run ~11:20 AM PT, overdue): **NO TRADE.** Books unchanged. Not published. Cash live ~11:20 AM PT: SPY 728.05, QQQ 667.15, IWM 262.20, NVDA 135.72, TSLA 383.00, XLK 164.55, ORCL 112.64, GLD 323.24, TLT 79.31, SCHD 34.71, QYLD 16.50 vs Tuesday closes 736.27 / 674.72 / 266.58 / 140.11 / 384.24 / 166.30 / 115.26 / 324.24 / 79.45 / 34.97 / 17.05 and vs 6am premarket 737.36 / 678.16 / 266.96 / 141.24 / 386.90 / 167.50 / 116.32 / 324.30 / 79.27 / 34.94 / 16.65. Futures: ES=F 7378 (−1.0%), NQ=F 27729.5 (−1.0%). Third straight down day: S&P about −1.0%, Nasdaq about −1.2%, on AI/tech weakness after the 6am bounce faded. NVDA 135.72 is about −3.1% vs Tuesday 140.11; that is the same chip/AI tape already known, milder than Dec 22’s −5.1% sell, and momentum is already flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL) and does not rebuy. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. TSLA −0.3% is flat; ORCL −2.3% and XLK −1.1% are the same AI tape, not a new exit. New vs 6am: Fed December minutes released 11:00 AM PT — almost all participants judged further hikes likely appropriate; a couple saw merit in 50 bp if inflation fails to progress. 10-year ~5.06%; TLT 79.31 is a modest yield dip, not a defensive rewrite. SpaceX −3% on the Anthropic/Grok report, Alphabet’s Gemini code-copy follow-through, and the cybersecurity rally (CRWD/PANW) are outside every sleeve. S.6088 is still unsigned and not yet law: Congress.gov still Presented Dec 21 / status To President; White House still lists H.R. 8481 and H.R. 9237 signed Dec 28, not S.6088; coverage still treats enactment as Jan 1 without a signature. China still restates countermeasures; no named rare-earth ban. Cuba still has not retaliated militarily. Oil CL=F 76.63 (−2.9%); no crude sleeve. Crypto live ~11:20 AM PT: BTC 48,252, ETH 1,555, SOL 58.60 vs Day-15 48,086.47 / 1,538.70 / 59.30 and vs 6am 48,749 / 1,579 / 60.39 — modest fade from the morning bounce; sleeves already hold the coins. Defensive holds. Cadence not run this sweep (RTH ticks continued separately; last completed slice 11:15 AM PT at `caaf434`; trades.length 1920/1861/9074). Official mark stays Day-15 `$8,325.32` / `fe76d63`.
- Wed Dec 30, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. Premarket is open; RTH starts 6:30 AM PT. Yahoo last premarket bars ~6:01 AM PT: SPY 737.36, QQQ 678.16, IWM 266.96, NVDA 141.24, TSLA 386.90, XLK 167.50, ORCL 116.32, GLD 324.30, TLT 79.27, SCHD 34.94, QYLD 16.65 vs Tuesday closes 736.27 / 674.72 / 266.58 / 140.11 / 384.24 / 166.30 / 115.26 / 324.24 / 79.45 / 34.97 / 17.05. Futures: ES=F 7462 (+0.1%), NQ=F 28141.5 (+0.4%), GC=F 3544.7, CL=F 76.93 (−2.5%). Overnight is a modest bounce after Tuesday’s second down day, not a new break. S.6088 is still unsigned and not yet law: Congress.gov still Presented Dec 21 / status To President; White House still lists H.R. 8481 and H.R. 9237 signed Dec 28, not S.6088; coverage still treats enactment as Jan 1 without a signature. NVDA 141.24 is +0.8% vs Tuesday 140.11, so this is not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). TSLA +0.7% and ORCL +0.9% / XLK +0.7% are the same bounce, not a new add. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. New vs Day-15: API reported an 8.5 million barrel crude build; WTI ~$77; no sleeve holds crude. Fed December minutes due 11:00 AM PT; 10-year ~5.08%; TLT 79.27 is a modest yield dip, not a defensive rewrite. QYLD 16.65 is a thin zero-volume premarket print while QQQ is bid, not a rewrite. Cybersecurity names bid after RS Group’s incident; CRWD/OKTA are outside every sleeve. China still restates countermeasures; no named rare-earth ban. Cuba still has not retaliated militarily. Crypto live ~6:01 AM PT: BTC 48,749, ETH 1,579, SOL 60.39 vs Day-15 48,086.47 / 1,538.70 / 59.30 — about +1.4% / +2.6% / +1.8%; sleeves already hold the coins, and that bounce is not a new structural break. Defensive holds. Cadence not run (RTH-only; first tick 6:30 AM PT). Official mark stays Day-15 `$8,325.32` / `fe76d63`.
- **NO TRADE.** Folded the 2pm news sweep into the official mark. Tuesday style books stayed unchanged after the 6am and 10am NO TRADE sweeps. Latest style fill remains Tuesday Dec 22’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). US cash closed. Official closes: SPY 736.27, QQQ 674.72, IWM 266.58, NVDA 140.11, TSLA 384.24, XLK 166.30, ORCL 115.26, GLD 324.24, TLT 79.45, SCHD 34.97, QYLD 17.05 vs Monday 738.58 / 678.67 / 267.21 / 141.85 / 385.83 / 167.34 / 117.71 / 329.02 / 79.67 / 34.93 / 17.09. S&P −0.34% to 7,393.40; Nasdaq −0.61% to 24,936.33; Dow −0.05% to 50,455.94. Second straight down day on higher yields (10-year ~5.06%) and AI/chip softness. NVDA closed 140.11 (−1.23% vs Monday 141.85), in line with the 10am 140.12 print. That close does not change the 6am/10am judgment: momentum is already flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL) and does not rebuy. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. TSLA 384.24 (−0.41%) after NHTSA upgraded its door-handle probe to an engineering analysis covering about 3.7 million vehicles; that filing is dated Monday and the cash reaction stayed muted, not a new TSLA exit. ORCL 115.26 (−2.08%) and XLK 166.30 (−0.62%) remain the same AI/risk-off tape, not a new exit. S.6088 is still unsigned: Congress.gov still Presented Dec 21; White House briefings still list H.R. 8481 and H.R. 9237 signed Dec 28, not S.6088; coverage still treats enactment as Jan 1 without a signature. China still restates countermeasures; no named rare-earth ban. Cuba still has not retaliated militarily; UN officials condemned Monday’s strike; cash reaction stayed muted. Alphabet’s Gemini code-copy breach and Micron’s ~−4.5% drop are outside every sleeve. GLD 324.24 (−1.45%) is the same higher-yield / stronger-dollar tape, not a defensive rewrite. TLT 79.45 is a modest yield dip, not a rewrite. Crypto live ~2:01 PM PT: BTC 48,086.47, ETH 1,538.70, SOL 59.30 vs Day-14 48,590.15 / 1,554.04 / 59.17 and vs 10am 47,941 / 1,530 / 58.88 — about −1.0% / −1.0% / +0.2% vs the mark; Mt. Gox’s ~$1.66B wallet move and the fade back under $49k are not a new structural break; sleeves already hold the coins. Defensive holds. Cadence not run this pass (RTH done; Tuesday fills 196/156/824; last tick `ce212fa`; trades.length 1774/1741/8452). No new style fills this pass.

## Marks at day-15 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-14 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,032.40 | +3.24% | −0.60% |
| index-only | style | $1,040.76 | +4.08% | −0.38% |
| momentum-swing | style | $1,094.51 | +9.45% | −0.88% |
| crypto-tilt | style | $1,034.04 | +3.40% | −0.74% |
| defensive | style | $982.56 | −1.74% | −0.58% |
| cadence-10 | cadence | $1,049.17 | +4.92% | −0.48% |
| cadence-25 | cadence | $1,046.48 | +4.65% | −0.32% |
| cadence-100 | cadence | $1,045.40 | +4.54% | −0.32% |

**Combined NAV (8 sleeves):** $8,325.32 (+4.07% vs $8,000). Prior combined mark (day-14) was $8,370.46. Day change about −0.54% / −$45.14.

## Key marks used (day-15 14:00 PT)

Equity prints are Tuesday’s cash close (21:00 UTC / 1:00 PM PT; ORCL 21:03 UTC). Crypto is the live print near 2:00 PM PT (22:01 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 736.27 |
| QQQ | 674.72 |
| IWM | 266.58 |
| NVDA | 140.11 |
| TSLA | 384.24 |
| XLK | 166.30 |
| ORCL | 115.26 |
| GLD | 324.24 |
| TLT | 79.45 |
| SCHD | 34.97 |
| QYLD | 17.05 |
| BTC-USD | 48086.47 |
| ETH-USD | 1538.70 |
| SOL-USD | 59.30 |

## Session notes (day-14 mark, 2026-12-28 14:00 PT)

- Tue Dec 29, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. Cash is open. Yahoo last bars ~10:02 AM PT: SPY 735.62, QQQ 675.66, IWM 266.12, NVDA 140.12, TSLA 384.86, XLK 166.33, ORCL 115.90, GLD 325.06, TLT 79.32, SCHD 34.90, QYLD 17.07 vs Monday closes 738.58 / 678.67 / 267.21 / 141.85 / 385.83 / 167.34 / 117.71 / 329.02 / 79.67 / 34.93 / 17.09 and vs 6am 738.48 / 677.28 / 142.03 / 384.72 / 167.04 / 117.71 / 328.79. Futures: ES=F 7453.25 (−0.4%), NQ=F 28097.75 (−0.3%), GC=F 3562.2, CL=F 79.33. Cash tape is a modest fade (S&P about −0.4%, Nasdaq about −0.5%) on rising yields and AI/chip softness, not a new break. S.6088 is still unsigned: Congress.gov still Presented Dec 21; White House still lists H.R. 8481 and H.R. 9237 signed Dec 28, not S.6088. NVDA 140.12 is −1.2% vs Monday 141.85 and −1.3% vs 6am 142.03 — milder than Tuesday Dec 22’s −5.1% sell, and momentum is already flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). TSLA −0.3% and ORCL −1.5% / XLK −0.6% are the same AI/risk-off tape, not a new exit. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. New vs 6am: Alphabet slipped after Google said a hacker copied Gemini model code; GOOGL is outside every sleeve. Micron about −2–4% and Intel about −1–2% are outside every sleeve. Case-Shiller October 20-city +2.45% y/y is a housing print; no sleeve holds homebuilders. China restated chip-bill concerns; no named rare-earth ban. Cuba still has not retaliated militarily; Trump said the US “may go all the way,” and the UN Security Council met; cash reaction stayed muted. 10-year ~5.06%; TLT 79.32 is a modest yield dip, not a defensive rewrite. GLD 325.06 (−1.2%) is the same higher-yield / stronger-dollar tape, not a rewrite. Oil CL=F 79.33 is little changed; no sleeve holds crude. Crypto live ~10:02 AM PT: BTC 47,941, ETH 1,530, SOL 58.88 vs Day-14 48,590 / 1,554 / 59.17 and vs 6am 48,180 / 1,545 / 59.37 — about −1.3% / −1.6% / −0.5% vs the mark on the same yield tape; sleeves already hold the coins, and that fade is not a new structural break. Defensive holds. Cadence not re-run this turn (10:00 tick already at `35c6716`; Tuesday fills so far 109/90/470; trades.length 1687/1675/8098). Official mark stays Day-14 `$8,370.46` / `325a9de`.

- Tue Dec 29, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. Premarket is open; RTH starts 6:30 AM PT. Yahoo last premarket bars ~6:03 AM PT: SPY 738.48, QQQ 677.28, IWM 266.83, NVDA 142.03, TSLA 384.72, XLK 167.04, ORCL 117.71, GLD 328.79, TLT 79.36, SCHD 34.92, QYLD 17.08 vs Monday closes 738.58 / 678.67 / 267.21 / 141.85 / 385.83 / 167.34 / 117.71 / 329.02 / 79.67 / 34.93 / 17.09. Futures: ES=F 7477.75 (flat), NQ=F 28119 (−0.2%), GC=F 3604, CL=F 80.02. Overnight is a hold tape after Monday’s muted close, not a new break. S.6088 is still unsigned: Congress.gov still Presented Dec 21; White House still lists H.R. 8481 and H.R. 9237 signed Dec 28, not S.6088; coverage still treats enactment as Jan 1 without a signature. NVDA 142.03 is +0.1% vs Monday 141.85, so this is not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). TSLA −0.3% and ORCL flat are the same Monday tape, not a new exit. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. New vs Day-14: Cuba severed diplomatic ties Monday after the strike; Reuters said there was no military retaliation, and futures stayed subdued. China still restates countermeasures; no named rare-earth ban. Asia bounced overnight (Nikkei +0.74%, Kospi +1.18%, Hang Seng +0.72%). The 10-year rose toward ~5.07–5.09%; TLT 79.36 is a modest yield dip, not a defensive rewrite. Oil CL=F 80.02 is little changed; no sleeve holds crude. Crypto live ~6:03 AM PT: BTC 48,179.92, ETH 1,544.80, SOL 59.37 vs Day-14 48,590.15 / 1,554.04 / 59.17 — about −0.8% / −0.6% / +0.3%; sleeves already hold the coins, and that fade is not a new structural break. Defensive holds. Cadence not run (RTH-only; first tick 6:30 AM PT). Official mark stays Day-14 `$8,370.46` / `325a9de`.

- **NO TRADE.** Folded the 2pm news sweep into the official mark. Monday style books stayed unchanged after the 6am and 10am NO TRADE sweeps. Latest style fill remains Tuesday’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). US cash closed. Official closes: SPY 738.58, QQQ 678.67, IWM 267.21, NVDA 141.85, TSLA 385.83, XLK 167.34, ORCL 117.71, GLD 329.02, TLT 79.67, SCHD 34.93, QYLD 17.09 vs Thursday 740.23 / 680.84 / 268.07 / 141.83 / 393.52 / 167.56 / 120.04 / 332.44 / 79.67 / 34.82 / 17.08. S&P −0.16% to 7,418.97; Nasdaq −0.38% to 25,090.63. NVDA opened near 138.65 after the chip-bill dip, then recovered to close 141.85 (+0.01%). That close does not change the 6am/10am judgment: momentum is already flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL) and does not rebuy a recovered name. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. TSLA 385.83 (−2.0%) and ORCL 117.71 (−1.9%) remain the same risk-off / AI tape, not a new exit. S.6088 is still unsigned: Congress.gov still Presented Dec 21; White House briefings list H.R. 8481 and H.R. 9237 signed Dec 28, not S.6088. China still restates countermeasures; no named rare-earth ban. Cuba expelled US diplomats; the close reaction stayed muted. Crypto live ~2:00 PM PT: BTC 48,590.15, ETH 1,554.04, SOL 59.17 vs Day-13 49,627.02 / 1,584.49 / 60.24 and vs 10am 48,573.78 / 1,542.89 / 59.10 — still near the morning fade after the Cuba strike; sleeves already hold the coins, and that fade is not a new structural break. Defensive holds. Cadence not run this pass (RTH done; Monday fills 183/156/828; last tick `4969d8f`). No new style fills this pass.

## Marks at day-14 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-13 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,038.64 | +3.86% | −0.66% |
| index-only | style | $1,044.73 | +4.47% | −0.26% |
| momentum-swing | style | $1,104.28 | +10.43% | −1.28% |
| crypto-tilt | style | $1,041.76 | +4.18% | −1.85% |
| defensive | style | $988.26 | −1.17% | −0.27% |
| cadence-10 | cadence | $1,054.21 | +5.42% | −0.17% |
| cadence-25 | cadence | $1,049.83 | +4.98% | −0.22% |
| cadence-100 | cadence | $1,048.75 | +4.87% | −0.22% |

**Combined NAV (8 sleeves):** $8,370.46 (+4.63% vs $8,000). Prior combined mark (day-13) was $8,423.17. Day change about −0.63% / −$52.71.

## Key marks used (day-14 14:00 PT)

Equity prints are Monday’s cash close (21:00 UTC / 1:00 PM PT; ORCL 21:03 UTC). Crypto is the live print near 2:00 PM PT (22:00 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 738.58 |
| QQQ | 678.67 |
| IWM | 267.21 |
| NVDA | 141.85 |
| TSLA | 385.83 |
| XLK | 167.34 |
| ORCL | 117.71 |
| GLD | 329.02 |
| TLT | 79.67 |
| SCHD | 34.93 |
| QYLD | 17.09 |
| BTC-USD | 48590.15 |
| ETH-USD | 1554.04 |
| SOL-USD | 59.17 |

## Session notes (day-13 mark, 2026-12-27 14:00 PT)

- Mon Dec 28, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. Cash is open. Live ~10:00 AM PT: SPY 737.13, QQQ 675.46, IWM 266.91, NVDA 139.92, TSLA 383.66, XLK 166.02, ORCL 116.46, GLD 328.66, TLT 79.58, SCHD 34.96, QYLD 17.05 vs Thursday 740.23 / 680.84 / 268.07 / 141.83 / 393.52 / 167.56 / 120.04 / 332.44 / 79.67 / 34.82 / 17.08 and vs 6am premarket 736.83 / 676.57 / 139.26 / 388.50 / 165.88 / 116.89 / 329.25. Cash tape did not change the 6am judgment: NVDA is 139.92 (−1.3% vs Thursday, +0.5% vs 6am 139.26), still milder than Tuesday’s −5.1% sell, and momentum is already flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). TSLA 383.66 (−2.5%) and ORCL 116.46 (−3.0%) are the same risk-off / AI tape, not a new XLK/ORCL/TSLA exit. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. New vs 6am: Cuba ordered US diplomats out of Havana after the overnight strike; officials said no further strikes are planned, and the cash reaction stayed muted versus the chip bill. China still restates countermeasures; no named rare-earth ban. Oil CL=F 79.51 is down vs 6am 81.20; no sleeve holds crude. Crypto live: BTC 48,573.78, ETH 1,542.89, SOL 59.10 vs 6am 48,555.94 / 1,542.08 / 59.03 — flat vs the morning print after the overnight dip; sleeves already hold the coins. Defensive holds. Cadence not re-run this turn (10:00 tick already at `17dd9a9`; Monday fills so far 109/90/479). Official mark stays Day-13 `$8,423.17` / `26f812d`.

- Mon Dec 28, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. Premarket is open; RTH starts 6:30 AM PT. Yahoo last premarket bars ~6:05 AM PT: SPY 736.83, QQQ 676.57, IWM 267.04, NVDA 139.26, TSLA 388.50, XLK 165.88, ORCL 116.89, GLD 329.25, TLT 79.75, SCHD 34.84, QYLD 17.01 vs Thursday closes 740.23 / 680.84 / 268.07 / 141.83 / 393.52 / 167.56 / 120.04 / 332.44 / 79.67 / 34.82 / 17.08. Futures: ES=F 7457.25 (−0.5%), NQ=F 28058.25 (−0.8%), GC=F 3600.6, CL=F 81.20. Reassessed Sunday’s S.6088 news now that premarket quotes exist: Trump will let the chip bill become law without signing; Congress.gov still Presented Dec 21; White House still lists the Dec 23 farm bill as the latest signing. Early coverage had NVDA about −2.5%; the 6:05 AM PT bar is 139.26 (−1.8% vs Thursday 141.83). That is a milder chip-bill dip than Tuesday’s −5.1% premarket sell, and momentum is already flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). XLK −1.0% and ORCL −2.6% are the same risk-off tape, not a new XLK/ORCL exit. Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. New vs Day-13: at ~11:08 PM PT Sunday / 2:08 AM ET Monday the US struck military targets in Havana; futures slipped, and analysts called the Cuba reaction muted versus the chip bill. China restated resolute countermeasures; no named rare-earth ban. Oil CL=F 81.20 is only modestly up after the Sunday reopen; no sleeve holds crude. Crypto live ~6:04 AM PT: BTC 48,555.94, ETH 1,542.08, SOL 59.03 vs Day-13 49,627.02 / 1,584.49 / 60.24 — about −2% risk-off with Cuba and the chip bill; sleeves already hold the coins, and that fade is not a new structural break. Defensive holds; GLD’s premarket dip is the stronger-dollar tape, not a rewrite. Cadence not run (RTH-only; first tick 6:30 AM PT). Official mark stays Day-13 `$8,423.17` / `26f812d`.



- **NO TRADE.** Folded the 2pm news sweep into the official mark. Sunday style books stayed unchanged after the 6am and 10am NO TRADE sweeps. Latest style fill remains Tuesday’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). Weekend: NYSE/Nasdaq shut. Equity marks are Thursday’s early close: SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83, TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08. CME futures still Thursday last at mark time (ES=F 7490.25, NQ=F 28246.5, GC=F 3651.5, CL=F 80.63); reopen 3:00 PM PT. No live US equity quote, so no equity fill. New vs 10am: at 1:26 PM PT Trump posted that he will not sign S.6088, calling it misguided and damaging to China relations, and that he will allow it to become law without a signature. Congress.gov still shows Presented to President on Dec 21; White House briefings still list the Dec 23 farm bill as the latest signing. That is material chip-bill news, but there is no public cash equity quote, so it is not a fill. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. Iran’s IRGC claimed two more Hormuz tanker mine hits Sunday afternoon; still unverified. Reuters reported a senior Iranian official said the US asked for direct talks, and Houthi-run TV reported a Saudi strike in Yemen. Those are oil and geopolitical headlines; no sleeve holds crude, and futures had not yet reopened. Crypto live ~2:00 PM PT: BTC 49,627.02, ETH 1,584.49, SOL 60.24 vs Day-12 49,208.69 / 1,573.21 / 59.94 and vs 10am 50,092.24 / 1,606.67 / 60.89 — faded back under $50k after the morning tags; sleeves already hold the coins, and a ~1% fade vs 10am is not a new structural break. Defensive holds. Cadence not run (weekend; Sunday fills 0; next RTH Monday 6:30 AM PT). No new style fills this pass.

## Marks at day-13 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-12 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,045.49 | +4.55% | +0.10% |
| index-only | style | $1,047.49 | +4.75% | 0.00% |
| momentum-swing | style | $1,118.59 | +11.86% | 0.00% |
| crypto-tilt | style | $1,061.43 | +6.14% | +0.70% |
| defensive | style | $990.95 | −0.91% | 0.00% |
| cadence-10 | cadence | $1,055.99 | +5.60% | 0.00% |
| cadence-25 | cadence | $1,052.16 | +5.22% | 0.00% |
| cadence-100 | cadence | $1,051.08 | +5.11% | 0.00% |

**Combined NAV (8 sleeves):** $8,423.17 (+5.29% vs $8,000). Prior combined mark (day-12) was $8,414.78. Day change about +0.10% / +$8.39.

## Key marks used (day-13 14:00 PT)

Equity prints are Thursday’s Christmas Eve early close (18:00 UTC / 10:00 AM PT; ORCL 18:02 UTC). Crypto is the live print near 2:00 PM PT (22:00 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 740.23 |
| QQQ | 680.84 |
| IWM | 268.07 |
| NVDA | 141.83 |
| TSLA | 393.52 |
| XLK | 167.56 |
| ORCL | 120.04 |
| GLD | 332.44 |
| TLT | 79.67 |
| SCHD | 34.82 |
| QYLD | 17.08 |
| BTC-USD | 49627.02 |
| ETH-USD | 1584.49 |
| SOL-USD | 60.24 |

## Session notes (day-12 mark, 2026-12-26 14:00 PT)

- **NO TRADE.** Folded the 2pm news sweep into the official mark. Saturday style books stayed unchanged after the 6am and 10am NO TRADE sweeps. Latest style fill remains Tuesday’s 6:00 AM PT momentum-swing sale of 1 NVDA at 134.1699 (t009). Weekend: NYSE/Nasdaq shut. Equity marks are Thursday’s early close: SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83, TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08. No live US equity quote, so no equity fill. S.6088 is still unsigned at 2pm: Congress.gov still shows Presented to President on Dec 21, and White House briefings still list the Dec 23 farm bill as the latest signing. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. Saturday recaps restate Thursday’s close, the unsigned chip bill, and China’s Friday countermeasure talk. Baghdad embassy warning, Cuba warship sighting, Tesla FSD/UK energy notes, and recycled Oracle copy already judged at 10am remain non-fills without a live equity quote. WSJ’s Saturday report of earlier Binance staff-computer breaches is historical; Binance said no funds were lost, and BTC is only about −1.1% vs Day-11. Lido’s Launchnodes validator exits are an ETH staking operations note; ETH is about −0.8% vs Day-11. Crypto live ~2:00 PM PT: BTC 49,208.69, ETH 1,573.21, SOL 59.94 vs Day-11 49,767.92 / 1,585.40 / 61.18 and vs 10am 49,366.22 / 1,577.66 / 60.06 — a further modest weekend fade after Friday’s $50k tag; sleeves already hold the coins, and a ~1–2% fade is not a new structural break. Defensive holds. Cadence not run (weekend; Saturday fills 0; next RTH Monday 6:30 AM PT). No new style fills this pass.
- Sun Dec 27, 6:00 AM PT: **NO TRADE.** Books unchanged. Not published. Sunday: NYSE/Nasdaq shut; next cash session Monday Dec 28. Equity quotes are still Thursday’s early close (SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83, TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08). CME futures still Thursday last (ES=F 7490.25, NQ=F 28246.5, GC=F 3651.5, CL=F 80.63) and reopen 3:00 PM PT. No live US equity quote, so no equity fill. Sunday recaps restate Thursday’s Santa-rally close, Wednesday’s Fed minutes due, and the unsigned chip bill. S.6088 is still unsigned: Congress.gov still shows Presented to President on Dec 21, White House briefings still list the Dec 23 farm bill as the latest signing, and Sunday coverage found no signing. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. New vs Day-12: China said Sunday it finished two U.S. trade-barrier probes and will release findings later; no named countermeasure, and there is no live US equity quote. Iran’s military claimed Saturday that four tankers hit mines near Hormuz; Reuters could not verify. Oil has had no session since the claim, no sleeve holds crude, and there is no public equity quote. Weekend NVDA frontier-model and Tesla Optimus notes have no live equity quote. A Sunday “pre-market” brief claiming NVDA −5.44% and WTI $87 is stale copy; Yahoo still prints Thursday last, and weekend NVDA perps sit near $141.85. Crypto live ~6:00 AM PT: BTC 49,589.29, ETH 1,585.31, SOL 60.12 vs Day-12 49,208.69 / 1,573.21 / 59.94 — a modest bounce back toward $50k after Saturday’s fade; sleeves already hold the coins, and a <1% bounce is not a new structural break. Difficulty cut and Saturday liquidations are tape notes, not a fill. Defensive holds. Cadence not run (weekend; next RTH Monday 6:30 AM PT). Official mark stays Day-12 `$8,414.78` / `66f96dd`.
- Sun Dec 27, 10:00 AM PT: **NO TRADE.** Books unchanged. Not published. Nothing material enough to fill since 6am. US cash still shut; equity quotes remain Thursday’s early close (SPY 740.23, QQQ 680.84, IWM 268.07, NVDA 141.83, TSLA 393.52, XLK 167.56, ORCL 120.04, GLD 332.44, TLT 79.67, SCHD 34.82, QYLD 17.08). CME futures still Thursday last (ES=F 7490.25, NQ=F 28246.5, GC=F 3651.5, CL=F 80.63) and reopen 3:00 PM PT. No live US equity quote, so no equity fill. S.6088 is still unsigned: Congress.gov still shows Presented to President on Dec 21, White House briefings still list the Dec 23 farm bill as the latest signing, and Sunday coverage still treats the bill as not law. That is not a new sell and not a rebuy. Momentum stays flat NVDA (cash 149.6199; holds TSLA / XLK / ORCL). Baseline keeps control NVDA. Index-only stays in SPY/QQQ/IWM. China still withholds the Sunday probe findings; later copy restates Friday’s countermeasure pledge without a named measure. New vs 6am: Iran claimed more Hormuz tanker mine hits early Sunday; overlap with Saturday’s unverified account is unclear. UKMTO confirmed a Saturday-night projectile strike and fire on a tanker 69 nm northeast of Jubail; crew safe. Gulf stocks, including Saudi Tadawul (−0.66%), closed lower Sunday. Those are oil and regional headlines; no sleeve holds crude, and futures have no new print. Bank of Israel Governor Amir Yaron said he will step down by March; no sleeve holds Israeli assets, and there is no live US equity quote. Crypto live ~10:00 AM PT: BTC 50,092.24, ETH 1,606.67, SOL 60.89 vs 6am 49,589.29 / 1,585.31 / 60.12 and vs Day-12 49,208.69 / 1,573.21 / 59.94 — BTC recrossed $50k on thin holiday volume after tagging it overnight and slipping back; sleeves already hold the coins, and a ~1% bounce vs 6am is not a new structural break. ETH’s $1,600 test, the staking exit queue, and Lido’s Launchnodes move are operational notes. Defensive holds. Cadence not run (weekend; next RTH Monday 6:30 AM PT). Official mark stays Day-12 `$8,414.78` / `66f96dd`.

## Marks at day-12 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-11 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,044.44 | +4.44% | −0.41% |
| index-only | style | $1,047.49 | +4.75% | 0.00% |
| momentum-swing | style | $1,118.59 | +11.86% | 0.00% |
| crypto-tilt | style | $1,054.09 | +5.41% | −1.10% |
| defensive | style | $990.95 | −0.91% | 0.00% |
| cadence-10 | cadence | $1,055.99 | +5.60% | 0.00% |
| cadence-25 | cadence | $1,052.16 | +5.22% | 0.00% |
| cadence-100 | cadence | $1,051.08 | +5.11% | 0.00% |

**Combined NAV (8 sleeves):** $8,414.78 (+5.18% vs $8,000). Prior combined mark (day-11) was $8,430.87. Day change about −0.19% / −$16.09.

## Key marks used (day-12 14:00 PT)

Equity prints are Thursday’s Christmas Eve early close (18:00 UTC / 10:00 AM PT; ORCL 18:02 UTC). Crypto is the live print near 2:00 PM PT (22:00 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 740.23 |
| QQQ | 680.84 |
| IWM | 268.07 |
| NVDA | 141.83 |
| TSLA | 393.52 |
| XLK | 167.56 |
| ORCL | 120.04 |
| GLD | 332.44 |
| TLT | 79.67 |
| SCHD | 34.82 |
| QYLD | 17.08 |
| BTC-USD | 49208.69 |
| ETH-USD | 1573.21 |
| SOL-USD | 59.94 |

## Marks at day-11 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-10 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,048.78 | +4.88% | +0.26% |
| index-only | style | $1,047.49 | +4.75% | 0.00% |
| momentum-swing | style | $1,118.59 | +11.86% | 0.00% |
| crypto-tilt | style | $1,065.84 | +6.58% | +2.08% |
| defensive | style | $990.95 | −0.91% | 0.00% |
| cadence-10 | cadence | $1,055.99 | +5.60% | 0.00% |
| cadence-25 | cadence | $1,052.16 | +5.22% | 0.00% |
| cadence-100 | cadence | $1,051.08 | +5.11% | 0.00% |

**Combined NAV (8 sleeves):** $8,430.87 (+5.39% vs $8,000). Prior combined mark (day-10) was $8,406.43. Day change about +0.29% / +$24.44.

## Key marks used (day-11 14:00 PT)

Equity prints are Thursday’s Christmas Eve early close (18:00 UTC / 10:00 AM PT; ORCL 18:02 UTC). Crypto is the live print near 2:00 PM PT (22:00 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 740.23 |
| QQQ | 680.84 |
| IWM | 268.07 |
| NVDA | 141.83 |
| TSLA | 393.52 |
| XLK | 167.56 |
| ORCL | 120.04 |
| GLD | 332.44 |
| TLT | 79.67 |
| SCHD | 34.82 |
| QYLD | 17.08 |
| BTC-USD | 49767.92 |
| ETH-USD | 1585.40 |
| SOL-USD | 61.18 |

## Marks at day-10 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-9 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,046.05 | +4.60% | +0.89% |
| index-only | style | $1,047.49 | +4.75% | +0.64% |
| momentum-swing | style | $1,118.59 | +11.86% | +0.60% |
| crypto-tilt | style | $1,044.13 | +4.41% | +2.63% |
| defensive | style | $990.95 | −0.91% | +0.26% |
| cadence-10 | cadence | $1,055.99 | +5.60% | +0.77% |
| cadence-25 | cadence | $1,052.16 | +5.22% | +0.78% |
| cadence-100 | cadence | $1,051.08 | +5.11% | +0.79% |

**Combined NAV (8 sleeves):** $8,406.43 (+5.08% vs $8,000). Prior combined mark (day-9) was $8,330.25. Day change about +0.91% / +$76.18.

## Key marks used (day-10 14:00 PT)

Equity prints are Thursday’s Christmas Eve early close (18:00 UTC / 10:00 AM PT; ORCL 18:02 UTC). Crypto is the live print near 2:00 PM PT (22:01 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 740.23 |
| QQQ | 680.84 |
| IWM | 268.07 |
| NVDA | 141.83 |
| TSLA | 393.52 |
| XLK | 167.56 |
| ORCL | 120.04 |
| GLD | 332.44 |
| TLT | 79.67 |
| SCHD | 34.82 |
| QYLD | 17.08 |
| BTC-USD | 48574.28 |
| ETH-USD | 1548.24 |
| SOL-USD | 60.40 |

## Marks at day-9 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-8 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,036.81 | +3.68% | +0.39% |
| index-only | style | $1,040.86 | +4.09% | +0.85% |
| momentum-swing | style | $1,111.97 | +11.20% | +0.39% |
| crypto-tilt | style | $1,017.41 | +1.74% | −2.22% |
| defensive | style | $988.42 | −1.16% | +0.37% |
| cadence-10 | cadence | $1,047.88 | +4.79% | +1.25% |
| cadence-25 | cadence | $1,044.00 | +4.40% | +0.81% |
| cadence-100 | cadence | $1,042.89 | +4.29% | +0.81% |

**Combined NAV (8 sleeves):** $8,330.25 (+4.13% vs $8,000). Prior combined mark (day-8) was $8,303.01. Day change about +0.33% / +$27.24.

## Key marks used (day-9 14:00 PT)

Equity prints are Wednesday’s cash close (21:00 UTC / 1:00 PM PT; ORCL 1:04 PM PT). Crypto is the live print near 2:00 PM PT (22:01 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 734.44 |
| QQQ | 677.26 |
| IWM | 266.77 |
| NVDA | 140.81 |
| TSLA | 394.02 |
| XLK | 166.81 |
| ORCL | 117.82 |
| GLD | 331.31 |
| TLT | 79.89 |
| SCHD | 34.51 |
| QYLD | 17.02 |
| BTC-USD | 46934.83 |
| ETH-USD | 1519.41 |
| SOL-USD | 58.88 |

## Marks at day-8 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-7 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,032.82 | +3.28% | −0.06% |
| index-only | style | $1,032.09 | +3.21% | −0.73% |
| momentum-swing | style | $1,107.65 | +10.77% | −1.80% |
| crypto-tilt | style | $1,040.48 | +4.05% | +5.71% |
| defensive | style | $984.82 | −1.52% | −0.19% |
| cadence-10 | cadence | $1,034.98 | +3.50% | −0.81% |
| cadence-25 | cadence | $1,035.64 | +3.56% | −0.41% |
| cadence-100 | cadence | $1,034.53 | +3.45% | −0.41% |

**Combined NAV (8 sleeves):** $8,303.01 (+3.79% vs $8,000). Prior combined mark (day-7) was $8,294.10. Day change about +0.11% / +$8.91.

## Key marks used (day-8 14:00 PT)

Equity prints are Tuesday’s cash close (21:00 UTC). Crypto is the live print near 2:00 PM PT (22:01 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 728.70 |
| QQQ | 669.19 |
| IWM | 265.58 |
| NVDA | 134.93 |
| TSLA | 392.16 |
| XLK | 164.74 |
| ORCL | 118.06 |
| GLD | 329.68 |
| TLT | 79.88 |
| SCHD | 34.34 |
| QYLD | 16.89 |
| BTC-USD | 47979.96 |
| ETH-USD | 1548.45 |
| SOL-USD | 61.15 |

## Marks at day-7 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-6 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,033.43 | +3.34% | −0.73% |
| index-only | style | $1,039.65 | +3.96% | +0.33% |
| momentum-swing | style | $1,127.96 | +12.80% | +0.03% |
| crypto-tilt | style | $984.25 | −1.57% | −3.21% |
| defensive | style | $986.70 | −1.33% | −0.50% |
| cadence-10 | cadence | $1,043.41 | +4.34% | +0.52% |
| cadence-25 | cadence | $1,039.92 | +3.99% | +0.55% |
| cadence-100 | cadence | $1,038.78 | +3.88% | +0.56% |

**Combined NAV (8 sleeves):** $8,294.10 (+3.68% vs $8,000). Prior combined mark (day-6) was $8,318.78. Day change about −0.30% / −$24.69.

## Key marks used (day-7 14:00 PT)

Equity prints are Monday’s cash close (21:00 UTC). Crypto is the live print near 2:00 PM PT (22:00 UTC).

| Symbol | Mark |
|--------|------|
| SPY | 731.48 |
| QQQ | 677.99 |
| IWM | 267.59 |
| NVDA | 141.44 |
| TSLA | 391.54 |
| XLK | 168.59 |
| ORCL | 120.98 |
| GLD | 331.29 |
| TLT | 79.98 |
| SCHD | 34.19 |
| QYLD | 17.00 |
| BTC-USD | 44872 |
| ETH-USD | 1475.97 |
| SOL-USD | 57.60 |

## Marks at day-6 14:00 PT (starting capital $1000 each)

| Account | Kind | NAV | Since start | Day vs day-5 |
|---------|------|-----|-------------|--------------|
| baseline | style | $1,041.05 | +4.10% | −0.30% |
| index-only | style | $1,036.27 | +3.63% | 0.00% |
| momentum-swing | style | $1,127.65 | +12.76% | 0.00% |
| crypto-tilt | style | $1,016.91 | +1.69% | −1.49% |
| defensive | style | $991.68 | −0.83% | 0.00% |
| cadence-10 | cadence | $1,037.97 | +3.80% | 0.00% |
| cadence-25 | cadence | $1,034.22 | +3.42% | 0.00% |
| cadence-100 | cadence | $1,033.04 | +3.30% | 0.00% |

**Combined NAV (8 sleeves):** $8,318.78 (+3.98% vs $8,000). Prior combined mark (day-5) was $8,337.31. Day change about −0.22% / −$18.53.

## Key marks used (day-6 14:00 PT)

US cash closed. Equity prints are Friday’s last valid quotes. CME futures still Friday last at 2:00 PM PT. Crypto is the live print near 2:00 PM PT.

| Symbol | Mark |
|--------|------|
| SPY | 727.39 |
| QQQ | 677.90 |
| IWM | 266.81 |
| NVDA | 141.22 |
| TSLA | 393.33 |
| XLK | 168.27 |
| ORCL | 120.46 |
| GLD | 333.99 |
| TLT | 80.34 |
| SCHD | 34.19 |
| QYLD | 17.12 |
| BTC-USD | 46378.16 |
| ETH-USD | 1535.88 |
| SOL-USD | 59.47 |

Window ends **2027-01-14** America/Los_Angeles. Live: https://fixler-fund.apps.grok.bot
