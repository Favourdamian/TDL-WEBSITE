import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { fetchVisitorChart, fetchVisitorHabits } from './owner.js';

const RANGES = [["7 days", 7], ["30 days", 30], ["90 days", 90], ["All time", 10000]];
const METRICS = [
  { key: "visitors", label: "Visitors" },
  { key: "fresh", label: "New visitors" },
  { key: "opens", label: "Times opened" },
  { key: "booked", label: "People booked" }
];
const LINE = "#be123c";
const count = (n) => Number(n).toLocaleString("en-NG");
const showDay = (day, options = { day: "numeric", month: "short" }) => new Date(`${day}T12:00:00`).toLocaleDateString("en-GB", options);

// The change from the days before, e.g. "▲ 20%"
function Change({ value, before }) {
  if (before === undefined) return null;
  const text = value === before ? "Same as before"
    : before === 0 ? `▲ ${count(value)} more`
    : `${value > before ? "▲" : "▼"} ${Math.round((Math.abs(value - before) / before) * 100)}%`;
  return <span className={`block text-[13px] font-semibold mt-0.5 ${value > before ? "text-emerald-700" : "text-zinc-600"}`}>{text}</span>;
}

// Whole-number steps for the side of the graph, so 3 visitors never gives "1.5"
function axisSteps(max) {
  const size = 10 ** Math.floor(Math.log10(Math.max(1, max / 4)));
  const step = [1, 2, 5, 10].map((n) => n * size).find((s) => s * 4 >= max);
  return Array.from({ length: Math.max(1, Math.ceil(max / step)) + 1 }, (_, i) => i * step);
}

const HEIGHT = 240;
const TOP = 26, BOTTOM = 30, LEFT = 44, RIGHT = 18;

function LineGraph({ days, metric }) {
  const box = useRef(null);
  const [width, setWidth] = useState(0);
  const [picked, setPicked] = useState(null);

  useLayoutEffect(() => {
    const watch = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  const values = days.map((d) => d[metric.key]);
  const steps = axisSteps(Math.max(...values));
  const last = days.length - 1;
  const x = (i) => (last ? LEFT + (i * (width - LEFT - RIGHT)) / last : (LEFT + width - RIGHT) / 2);
  const y = (v) => HEIGHT - BOTTOM - (v / steps.at(-1)) * (HEIGHT - TOP - BOTTOM);
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ");

  // Evenly spaced dates that always include the first and the last day
  const gaps = Math.min(last, width < 480 ? 3 : 6);
  const dates = [...new Set(Array.from({ length: gaps + 1 }, (_, i) => Math.round((i * last) / (gaps || 1))))];

  const at = picked === null ? null : Math.min(picked, last);
  const follow = (e) => {
    const left = e.clientX - box.current.getBoundingClientRect().left;
    setPicked(Math.max(0, Math.min(last, Math.round(((left - LEFT) / (width - LEFT - RIGHT)) * last))));
  };
  const keys = (e) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!move) return;
    e.preventDefault();
    setPicked(Math.max(0, Math.min(last, (at ?? last) + move)));
  };
  const dayName = (i) => (i === last ? "Today" : showDay(days[i].day, { weekday: "short", day: "numeric", month: "short" }));

  return (
    <div
      ref={box}
      tabIndex={0}
      role="group"
      aria-label={`Graph of ${metric.label.toLowerCase()} per day. Use the left and right arrow keys to read each day.`}
      onKeyDown={keys}
      onFocus={() => setPicked((p) => p ?? last)}
      onBlur={() => setPicked(null)}
      onPointerDown={follow}
      onPointerMove={follow}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setPicked(null); }}
      style={{ height: HEIGHT, touchAction: "pan-y" }}
      className="relative select-none rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300">
      {width > 0 && (
        <svg width={width} height={HEIGHT} className="block" aria-hidden="true">
          {steps.map((s) => (
            <g key={s}>
              <line x1={LEFT} x2={width - RIGHT} y1={y(s)} y2={y(s)} stroke="#e4e4e7" />
              <text x={LEFT - 10} y={y(s) + 4} textAnchor="end" fontSize="12" fill="#52525b" style={{ fontVariantNumeric: "tabular-nums" }}>{count(s)}</text>
            </g>
          ))}
          {dates.map((i) => (
            <text key={i} x={x(i)} y={HEIGHT - 8} textAnchor={!last ? "middle" : i === last ? "end" : i === 0 ? "start" : "middle"} fontSize="12" fill="#52525b">{showDay(days[i].day)}</text>
          ))}
          {last > 0 && <polygon points={`${x(0)},${y(0)} ${points} ${x(last)},${y(0)}`} fill={LINE} opacity="0.1" />}
          <polyline points={points} fill="none" stroke={LINE} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          {at !== null && <line x1={x(at)} x2={x(at)} y1={TOP} y2={HEIGHT - BOTTOM} stroke="#71717a" />}
          <circle cx={x(at ?? last)} cy={y(values[at ?? last])} r="5" fill={LINE} stroke="#fff" strokeWidth="2" />
        </svg>
      )}
      {at !== null && width > 0 && (
        <div
          role="status"
          style={{ left: Math.max(64, Math.min(width - 64, x(at))) }}
          className="absolute top-0 -translate-x-1/2 px-3 py-1.5 rounded-xl bg-zinc-900 text-white text-center whitespace-nowrap pointer-events-none">
          <strong className="text-base">{count(values[at])}</strong>
          <span className="block text-xs text-zinc-200">{dayName(at)}</span>
        </div>
      )}
    </div>
  );
}

const SOURCE_NAMES = {
  tiktok: "TikTok", instagram: "Instagram", whatsapp: "WhatsApp", facebook: "Facebook", google: "Google",
  other: "Other websites", direct: "Typed the address, or unknown"
};

function Sources({ sources }) {
  const most = Math.max(...sources.map((s) => s.visitors));
  const all = sources.reduce((sum, s) => sum + s.visitors, 0);
  return (
    <ul className="space-y-4">
      {sources.map((s) => (
        <li key={s.source}>
          <p className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-zinc-800">{SOURCE_NAMES[s.source]}</span>
            <span className="text-zinc-600 whitespace-nowrap"><strong className="text-zinc-900">{count(s.visitors)}</strong> · {Math.round((s.visitors / all) * 100)}%</span>
          </p>
          <span className="block h-2 mt-1.5 rounded-r bg-rose-700" style={{ width: `${Math.max(1, (s.visitors / most) * 100)}%` }} />
        </li>
      ))}
    </ul>
  );
}

const showHour = (h) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;

// Which hours of the day are busiest. Tap or hover an hour to read it.
function Hours({ hours }) {
  const most = Math.max(...hours);
  const busiest = hours.indexOf(most);
  const [picked, setPicked] = useState(null);
  const at = picked ?? busiest;
  return (
    <div>
      <p className="text-sm text-zinc-700 mb-4" role="status">
        {picked === null && "Busiest: "}<strong className="text-zinc-900">{showHour(at)} to {showHour((at + 1) % 24)}</strong>, {count(hours[at])} {hours[at] === 1 ? "visitor" : "visitors"}
      </p>
      <div className="flex h-36 border-b border-zinc-300" onPointerLeave={(e) => { if (e.pointerType === "mouse") setPicked(null); }}>
        {hours.map((n, h) => (
          <button
            key={h}
            type="button"
            aria-label={`${showHour(h)}: ${n}`}
            onPointerEnter={() => setPicked(h)}
            onFocus={() => setPicked(h)}
            onBlur={() => setPicked(null)}
            onClick={() => setPicked(h)}
            className="flex-1 min-w-0 h-full px-px flex items-end justify-center cursor-pointer focus:outline-none">
            <span className={`w-full max-w-[24px] rounded-t transition-colors ${h === at ? "bg-rose-700" : "bg-rose-200"}`} style={{ height: n ? `${Math.max(2, (n / most) * 100)}%` : 0 }} />
          </button>
        ))}
      </div>
      <div className="flex justify-between text-xs text-zinc-600 mt-2" aria-hidden="true">
        {["12 am", "6 am", "12 pm", "6 pm", "11 pm"].map((t) => <span key={t}>{t}</span>)}
      </div>
    </div>
  );
}

// Owner portal tab: how many people visit the website and how many book
export default function VisitorStats() {
  const [range, setRange] = useState(7);
  const [metric, setMetric] = useState(METRICS[0]);
  const [stats, setStats] = useState(null);
  const [habits, setHabits] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ended = false;
    const load = () => Promise.all([fetchVisitorChart(range), fetchVisitorHabits(range)])
      .then(([s, h]) => { if (!ended) { setStats({ ...s, range }); setHabits(h); setError(""); } })
      .catch((err) => { if (!ended) setError(err.message); });
    load();
    const timer = setInterval(() => { if (document.visibilityState === "visible") load(); }, 30_000);
    return () => { ended = true; clearInterval(timer); };
  }, [range]);

  if (!stats) {
    return <p className="text-sm text-zinc-600 py-6">{error ? `Could not load visitor numbers: ${error}` : "Loading visitor numbers..."}</p>;
  }
  if (!stats.since) {
    return <p className="text-sm text-zinc-600 py-10 text-center">No visitors counted yet. They will show here as people open your website.</p>;
  }

  const { days, total, before } = stats;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex w-full sm:w-auto p-1 rounded-full bg-zinc-100" role="group" aria-label="Choose how many days to show">
          {RANGES.map(([label, n]) => (
            <button
              key={n}
              type="button"
              aria-pressed={range === n}
              onClick={() => setRange(n)}
              className={`h-10 flex-1 sm:flex-none px-1 sm:px-4 rounded-full text-[13px] sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${range === n ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-600 hover:text-zinc-900"}`}>
              {label}
            </button>
          ))}
        </div>
        <p className="flex items-center gap-2 text-sm text-zinc-700">
          <span className="w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true" />
          <span><strong className="text-zinc-900">{count(stats.now)}</strong> on the site now</span>
        </p>
      </div>

      {error && <p className="text-sm text-rose-800">Could not refresh: {error}</p>}

      <div className={`space-y-5 transition-opacity ${stats.range === range ? "" : "opacity-50"}`}>
        <div>
          <p className="text-sm text-zinc-600 mb-3">
            {days.length > 1 ? `${showDay(days[0].day)} to today` : "Today"}
            {before && `, compared with the ${days.length === 1 ? "day" : `${days.length} days`} before`}
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3" role="group" aria-label="Choose what the graph shows">
            {METRICS.map((m) => (
              <button
                key={m.key}
                type="button"
                aria-pressed={metric === m}
                onClick={() => setMetric(m)}
                className={`flex flex-col p-3.5 sm:p-4 rounded-2xl border text-left transition cursor-pointer ${metric === m ? "bg-rose-50 border-rose-600" : "bg-white border-zinc-200 hover:border-zinc-400"}`}>
                <span className="block text-[13px] text-zinc-700">{m.label}</span>
                <span className="block text-2xl sm:text-3xl font-bold text-zinc-900 mt-auto pt-1">{count(total[m.key])}</span>
                <Change value={total[m.key]} before={before?.[m.key]} />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 p-3 sm:p-5">
          <h4 className="text-base font-bold text-zinc-900 mb-3 px-1">{metric.label} per day</h4>
          <LineGraph days={days} metric={metric} />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-zinc-200 p-4 sm:p-5">
            <h4 className="text-base font-bold text-zinc-900 mb-4">Where visitors come from</h4>
            {habits.sources.length ? <Sources sources={habits.sources} /> : <p className="text-sm text-zinc-600">This fills in as new visitors arrive.</p>}
          </div>
          <div className="rounded-2xl border border-zinc-200 p-4 sm:p-5">
            <h4 className="text-base font-bold text-zinc-900 mb-4">Busiest hours</h4>
            {habits.hours.some(Boolean) ? <Hours hours={habits.hours} /> : <p className="text-sm text-zinc-600">This fills in as new visitors arrive.</p>}
          </div>
        </div>

        <details className="rounded-2xl border border-zinc-200">
          <summary className="px-4 py-3.5 text-sm font-bold text-zinc-900 cursor-pointer">See every day in a list</summary>
          <div className="max-h-96 overflow-y-auto border-t border-zinc-200">
            <table className="w-full text-[13px] sm:text-sm">
              <thead className="sticky top-0 bg-zinc-50 text-zinc-700">
                <tr>
                  <th className="py-2.5 pl-3 pr-1 sm:px-4 text-left font-bold">Day</th>
                  {["Visitors", "New", "Opened", "Booked"].map((h) => <th key={h} className="py-2.5 px-1.5 last:pr-3 sm:px-4 text-right font-bold">{h}</th>)}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {[...days].reverse().map((d) => (
                  <tr key={d.day} className="border-t border-zinc-100">
                    <th className="py-2.5 pl-3 pr-1 sm:px-4 text-left font-semibold text-zinc-700 whitespace-nowrap">{showDay(d.day)}</th>
                    {METRICS.map((m) => <td key={m.key} className="py-2.5 px-1.5 last:pr-3 sm:px-4 text-right text-zinc-900">{count(d[m.key])}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>

      <p className="text-[13px] leading-relaxed text-zinc-600">
        Visitors counted since {showDay(stats.since, { day: "numeric", month: "long", year: "numeric" })}.
        Someone who comes on three days counts once in the total and once on each day.
        Someone using two phones or browsers counts twice. Your own devices are not counted once you have logged in on them.
        Deleted orders are not included in the bookings.
        {habits.since && ` Apps and hours counted since ${showDay(habits.since, { day: "numeric", month: "long", year: "numeric" })}.`}
      </p>
    </div>
  );
}
