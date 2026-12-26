import React from 'react';
import { TrendingUp, Activity, Clock, Flame, CheckCircle2 } from 'lucide-react';

export const KpiCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      {/* Card 1: Total Reported */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 shadow-xl relative overflow-hidden group hover:border-cyan-500/50 transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Reported</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> 842 Resolved
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <div className="text-2xl font-black text-slate-100">1,482</div>
          {/* Cyan Mini Sparkline / Trend */}
          <div className="flex items-center gap-1 text-[11px] font-bold text-cyan-400 bg-cyan-950/50 px-2 py-0.5 rounded-lg border border-cyan-500/20">
            <TrendingUp className="w-3 h-3" /> +12% this week
          </div>
        </div>
        <div className="mt-3 w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full w-[65%] rounded-full"></div>
        </div>
      </div>

      {/* Card 2: Critical / Active */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 shadow-xl relative overflow-hidden group hover:border-amber-500/50 transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Critical / Active</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1">
            <Activity className="w-3 h-3 animate-pulse" /> Status / Active
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <div className="text-2xl font-black text-amber-400">234</div>
          <div className="text-[10px] font-medium text-slate-400">
            118 Potholes • 74 Waterlogging
          </div>
        </div>
        <div className="mt-3 w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-amber-500 to-rose-500 h-full w-[45%] rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Card 3: Avg Resolution Time */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 shadow-xl relative overflow-hidden group hover:border-blue-500/50 transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Avg Resolution Time</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
            Speed metric
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <div className="text-2xl font-black text-slate-100">38.2 Hrs</div>
          <div className="text-[11px] font-bold text-emerald-400">
            ↓ 4.8 hrs vs last month
          </div>
        </div>
        <div className="mt-3 w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full w-[80%] rounded-full"></div>
        </div>
      </div>

      {/* Card 4: Highest-Severity Ward */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 shadow-xl relative overflow-hidden group hover:border-rose-500/50 transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Highest-Severity Ward</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center gap-1">
            <Flame className="w-3 h-3" /> Critical Cluster
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <div className="text-xl font-black text-rose-400 truncate">L Ward (Kurla)</div>
          <div className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
            218 High-Priority Pins
          </div>
        </div>
        <div className="mt-3 w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-rose-500 to-purple-600 h-full w-[90%] rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};
