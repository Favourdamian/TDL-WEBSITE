import React, { useEffect, useState } from 'react';
import { fetchVisitorStats } from './owner.js';

// Owner portal tab: how many people visit the website and how many book
export default function VisitorStats() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ended = false;
    const load = () => fetchVisitorStats()
      .then((s) => { if (!ended) { setStats(s); setError(""); } })
      .catch((err) => { if (!ended) setError(err.message); });
    load();
    const timer = setInterval(() => { if (document.visibilityState === "visible") load(); }, 30_000);
    return () => { ended = true; clearInterval(timer); };
  }, []);

  if (!stats) {
    return <p className="text-sm text-zinc-600 py-6">{error ? `Could not load visitor numbers: ${error}` : "Loading visitor numbers..."}</p>;
  }

  const since = stats.since && new Date(`${stats.since}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const cell = "py-3 px-2 sm:px-4 text-right font-black text-zinc-900";
  const head = "py-2.5 px-2 sm:px-4 text-right font-bold";

  return (
    <div className="space-y-4">
      <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
        <span className="text-xs text-emerald-700">On the site now</span>
        <p className="text-2xl font-black text-emerald-700">{stats.now}</p>
      </div>

      <div className="rounded-2xl border border-zinc-200 overflow-hidden">
        <table className="w-full text-xs sm:text-sm">
          <thead className="bg-rose-50 text-zinc-700">
            <tr>
              <th className="py-2.5 px-3 sm:px-4 text-left font-bold">Period</th>
              <th className={head}>Visitors</th>
              <th className={head}>Times opened</th>
              <th className={head}>People who booked</th>
            </tr>
          </thead>
          <tbody>
            {stats.periods.map((p) => (
              <tr key={p.label} className="border-t border-zinc-100">
                <th className="py-3 px-3 sm:px-4 text-left font-semibold text-zinc-700">{p.label}</th>
                <td className={cell}>{p.visitors}</td>
                <td className={cell}>{p.opens}</td>
                <td className={cell}>{p.booked}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-zinc-600">
        {since ? `Visitors counted since ${since}. ` : "No visitors counted yet. "}
        Someone using two phones or browsers counts twice. Your own devices are not counted once you have logged in on them.
        Deleted orders are not included in the bookings.
      </p>
    </div>
  );
}
