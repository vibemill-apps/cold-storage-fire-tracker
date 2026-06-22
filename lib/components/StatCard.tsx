interface StatCardProps {
  label: string;
  value: string;
  sublabel?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'red' | 'amber' | 'blue' | 'emerald' | 'rose';
}

const colorMap = {
  red: 'border-red-500/30 bg-red-500/5',
  amber: 'border-amber-500/30 bg-amber-500/5',
  blue: 'border-blue-500/30 bg-blue-500/5',
  emerald: 'border-emerald-500/30 bg-emerald-500/5',
  rose: 'border-rose-500/30 bg-rose-500/5',
};

const textColorMap = {
  red: 'text-red-400',
  amber: 'text-amber-400',
  blue: 'text-blue-400',
  emerald: 'text-emerald-400',
  rose: 'text-rose-400',
};

export function StatCard({ label, value, sublabel, trend, color = 'blue' }: StatCardProps) {
  return (
    <div
      className={`rounded-lg border p-4 ${colorMap[color]} transition-all hover:brightness-110 cursor-default`}
      title={`Trend: ${trend === 'up' ? 'Increasing' : trend === 'down' ? 'Decreasing' : 'Stable'}`}
    >
      <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">{label}</p>
      <p className={`text-3xl font-bold ${textColorMap[color]}`}>
        {value}
        {trend === 'up' && <span className="ml-2 text-lg">↑</span>}
        {trend === 'down' && <span className="ml-2 text-lg">↓</span>}
      </p>
      {sublabel && <p className="text-xs text-slate-500 mt-1">{sublabel}</p>}
    </div>
  );
}
