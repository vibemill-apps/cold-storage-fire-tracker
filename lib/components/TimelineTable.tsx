import { useState } from 'react';
import { fireData } from '@/lib/data';

export function TimelineTable() {
  const [sortAsc, setSortAsc] = useState(true);

  const sortedTimeline = [...fireData.timeline].sort((a, b) => {
    const dateA = new Date(`2026 ${a.date} ${a.time}`).getTime();
    const dateB = new Date(`2026 ${b.date} ${b.time}`).getTime();
    return sortAsc ? dateA - dateB : dateB - dateA;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Incident Timeline</h2>
        <button
          onClick={() => setSortAsc(!sortAsc)}
          className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors bg-slate-800 px-3 py-1.5 rounded"
        >
          Sort {sortAsc ? '↓ newest' : '↑ oldest'}
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/50">
              <th className="text-left px-4 py-3 font-medium text-slate-400">Date</th>
              <th className="text-left px-4 py-3 font-medium text-slate-400">Time</th>
              <th className="text-left px-4 py-3 font-medium text-slate-400">Event</th>
            </tr>
          </thead>
          <tbody>
            {sortedTimeline.map((entry, i) => (
              <tr
                key={i}
                className={`border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors ${
                  i === sortedTimeline.length - 1 ? 'border-b-0' : ''
                }`}
              >
                <td className="px-4 py-3 text-slate-300 whitespace-nowrap">{entry.date}</td>
                <td className="px-4 py-3 text-slate-400 whitespace-nowrap">{entry.time}</td>
                <td className="px-4 py-3 text-slate-200">{entry.event}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-600 mt-2 italic">
        * Timeline based on publicly reported information from local authorities and news sources.
      </p>
    </div>
  );
}
