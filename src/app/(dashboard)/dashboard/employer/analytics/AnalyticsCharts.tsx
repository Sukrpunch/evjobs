'use client';

import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';

interface ViewDataPoint {
  date: string;
  views: number;
}

interface JobPerformanceRow {
  title: string;
  views: number;
  applications: number;
}

interface Props {
  viewTrend: ViewDataPoint[];
  jobPerformance: JobPerformanceRow[];
  profileStrength: number;
  strengthItems: { label: string; done: boolean }[];
  percentile: number;
}

const COLORS = ['#059669', '#10b981', '#34d399', '#6ee7b7', '#a7f3d0'];

export function AnalyticsCharts({
  viewTrend,
  jobPerformance,
  profileStrength,
  strengthItems,
  percentile,
}: Props) {
  return (
    <div className="space-y-6">

      {/* Profile strength + percentile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* Strength score */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Profile Strength</p>
              <p className="text-4xl font-extrabold text-slate-900 mt-1">{profileStrength}%</p>
            </div>
            <div className="relative w-16 h-16">
              <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15.9" fill="none"
                  stroke={profileStrength >= 80 ? '#059669' : profileStrength >= 50 ? '#f59e0b' : '#ef4444'}
                  strokeWidth="3"
                  strokeDasharray={`${profileStrength} ${100 - profileStrength}`}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
          <div className="space-y-2">
            {strengthItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-sm">
                <span className={item.done ? 'text-emerald-500' : 'text-slate-300'}>
                  {item.done ? '✓' : '○'}
                </span>
                <span className={item.done ? 'text-slate-700' : 'text-slate-400'}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Percentile */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wide">Employer Ranking</p>
            <p className="text-5xl font-extrabold text-emerald-400 mt-2">
              Top {percentile}%
            </p>
            <p className="text-slate-300 text-sm mt-2">
              of employers on BESSjobs.com this month
            </p>
          </div>
          <div className="mt-6 bg-white/10 rounded-xl p-3 text-xs text-slate-300">
            💡 Post more jobs and complete your profile to move up the rankings — candidates browse top employers first.
          </div>
        </div>
      </div>

      {/* 30-day view trend */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Profile Views — Last 30 Days</p>
        {viewTrend.length === 0 ? (
          <div className="h-40 flex items-center justify-center text-slate-400 text-sm">
            No view data yet — share your profile to get started.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={viewTrend} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="viewGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 12 }}
                labelStyle={{ fontWeight: 600 }}
              />
              <Area
                type="monotone" dataKey="views" stroke="#059669"
                strokeWidth={2} fill="url(#viewGradient)" dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Job performance */}
      {jobPerformance.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Listing Performance</p>
          <ResponsiveContainer width="100%" height={Math.max(180, jobPerformance.length * 52)}>
            <BarChart
              data={jobPerformance}
              layout="vertical"
              margin={{ top: 0, right: 20, bottom: 0, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} allowDecimals={false} />
              <YAxis
                type="category" dataKey="title"
                tick={{ fontSize: 11, fill: '#475569' }} tickLine={false} axisLine={false}
                width={160}
              />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 12 }}
              />
              <Bar dataKey="views" name="Views" radius={[0, 4, 4, 0]}>
                {jobPerformance.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-emerald-600 inline-block" /> Views per listing</span>
          </div>
        </div>
      )}
    </div>
  );
}
