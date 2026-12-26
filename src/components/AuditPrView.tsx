import React from 'react';
import { GitPullRequest, ShieldCheck, ExternalLink, Code2, CheckCircle2 } from 'lucide-react';

export const AuditPrView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn select-none">
      <div className="bg-slate-900/85 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-6 shadow-2xl space-y-6">
        <div>
          <h2 className="text-lg font-black text-slate-100 mb-1 flex items-center gap-2">
            <GitPullRequest className="w-5 h-5 text-cyan-400" /> SWoC '27 Contributor Audit & PR Review Hub
          </h2>
          <p className="text-xs text-slate-400">Guidelines, good-first-issues, and repository PR review standards for CivicPulse.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <Code2 className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold text-slate-200">TypeScript & React 19</h3>
            <p className="text-xs text-slate-400">All components must be strictly typed with zero implicit any types. Use Tailwind CSS v4 for styling.</p>
          </div>
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold text-slate-200">GIS Map Standards</h3>
            <p className="text-xs text-slate-400">Ensure MapTiler tiles include graceful fallback to CARTO dark tiles so offline testing never fails.</p>
          </div>
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <CheckCircle2 className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-bold text-slate-200">Haversine Validation</h3>
            <p className="text-xs text-slate-400">Maintain the 150m proximity duplicate check in `src/utils/proximity.ts` for all new report submissions.</p>
          </div>
        </div>

        <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-200">Active Good First Issues</h3>
          <div className="space-y-2">
            {[
              { title: 'Add export to GeoJSON feature for municipal ward dispatches', label: 'Good First Issue', pr: '#142' },
              { title: 'Implement real-time WebSocket reconnect backoff for emergency alerts', label: 'Backend / WS', pr: '#138' },
              { title: 'Optimize Leaflet marker clustering for 1,000+ simultaneous pins', label: 'GIS Performance', pr: '#129' },
            ].map((issue, idx) => (
              <div key={idx} className="p-3 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/50 mr-2">{issue.label}</span>
                  <span className="text-slate-200 font-semibold">{issue.title}</span>
                </div>
                <span className="text-slate-500 font-mono">{issue.pr}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
