# FIXLER — Thousand Dollar Challenge

Simulated $1000 / ~one-month investment tracker for Jeremy Fixler.

## Run locally

```bash
cd challenge
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Data

Portfolio source of truth: `data/portfolio.json`

- Edit that file to place trades and append daily snapshots
- The UI mark-to-markets open positions via Yahoo Finance public quotes
- Operator notes live in the Project store: `internal/challenge-operator-notes.md`

## Scripts

```bash
npm run quotes -- QQQ,NVDA,SOL-USD,GLD
```
