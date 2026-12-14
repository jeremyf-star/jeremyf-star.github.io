import type { Snapshot } from "@/lib/types";

type Props = {
  snapshots: Snapshot[];
  liveNav: number;
  startingCapital: number;
};

export function EquityCurve({ snapshots, liveNav, startingCapital }: Props) {
  const points = [
    ...snapshots.map((s) => ({ date: s.date, nav: s.nav, label: s.label })),
    {
      date: "live",
      nav: liveNav,
      label: "live",
    },
  ];

  const values = points.map((p) => p.nav);
  const min = Math.min(startingCapital * 0.97, ...values) * 0.995;
  const max = Math.max(startingCapital * 1.03, ...values) * 1.005;
  const w = 640;
  const h = 180;
  const pad = 12;

  const coords = points.map((p, i) => {
    const x =
      pad +
      (points.length === 1
        ? (w - pad * 2) / 2
        : (i / (points.length - 1)) * (w - pad * 2));
    const y = pad + (1 - (p.nav - min) / (max - min || 1)) * (h - pad * 2);
    return { x, y, ...p };
  });

  const path = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");

  const area = `${path} L ${coords.at(-1)!.x.toFixed(1)} ${(h - pad).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(h - pad).toFixed(1)} Z`;
  const up = liveNav >= startingCapital;

  return (
    <svg
      className="equity-curve"
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label="Equity curve"
    >
      <defs>
        <linearGradient id="eqFill" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={up ? "var(--gain)" : "var(--loss)"}
            stopOpacity="0.35"
          />
          <stop
            offset="100%"
            stopColor={up ? "var(--gain)" : "var(--loss)"}
            stopOpacity="0"
          />
        </linearGradient>
      </defs>
      <line
        x1={pad}
        x2={w - pad}
        y1={pad + (1 - (startingCapital - min) / (max - min || 1)) * (h - pad * 2)}
        y2={pad + (1 - (startingCapital - min) / (max - min || 1)) * (h - pad * 2)}
        className="equity-baseline"
      />
      <path d={area} fill="url(#eqFill)" />
      <path
        d={path}
        fill="none"
        stroke={up ? "var(--gain)" : "var(--loss)"}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {coords.map((c) => (
        <circle
          key={`${c.date}-${c.label}`}
          cx={c.x}
          cy={c.y}
          r={c.label === "live" ? 4.5 : 3}
          fill={up ? "var(--gain)" : "var(--loss)"}
        />
      ))}
    </svg>
  );
}
