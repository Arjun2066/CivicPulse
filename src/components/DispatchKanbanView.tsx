import React from 'react';
import { CivicIssue, IssueStatus } from '../types/issue';
import { Kanban, ShieldCheck, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

interface DispatchKanbanViewProps {
  issues: CivicIssue[];
  onStatusChange: (id: string, newStatus: IssueStatus) => void;
  onSelectIssue: (issue: CivicIssue) => void;
  onJumpToMap: () => void;
}

export const DispatchKanbanView: React.FC<DispatchKanbanViewProps> = ({
  issues,
  onStatusChange,
  onSelectIssue,
  onJumpToMap
}) => {
  const columns: { status: IssueStatus; label: string; color: string }[] = [
    { status: 'reported', label: 'Reported', color: 'border-slate-700 text-slate-300' },
    { status: 'verified', label: 'Verified', color: 'border-cyan-500/40 text-cyan-400' },
    { status: 'dispatched', label: 'Dispatched', color: 'border-blue-500/40 text-blue-400' },
    { status: 'in_progress', label: 'In Progress', color: 'border-amber-500/40 text-amber-400' },
    { status: 'resolved', label: 'Resolved', color: 'border-emerald-500/40 text-emerald-400' },
  ];

  return (
    <div className="space-y-4 animate-fadeIn select-none">
      <div className="bg-slate-900/85 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-6 shadow-2xl">
        <h2 className="text-lg font-black text-slate-100 mb-1 flex items-center gap-2">
          <Kanban className="w-5 h-5 text-cyan-400" /> Dispatch & Resolution Kanban Pipeline
        </h2>
        <p className="text-xs text-slate-400 mb-6">Drag or advance civic incidents across municipal dispatch stages.</p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {columns.map((col) => {
            const colIssues = issues.filter(i => i.status === col.status);
            return (
              <div key={col.status} className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col min-h-[450px]">
                <div className={`pb-2.5 mb-3 border-b flex items-center justify-between text-xs font-bold uppercase tracking-wider ${col.color}`}>
                  <span>{col.label}</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 font-mono text-[10px]">
                    {colIssues.length}
                  </span>
                </div>

                <div className="flex-1 space-y-2.5 overflow-y-auto">
                  {colIssues.map((issue) => (
                    <div
                      key={issue.id}
                      className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2 hover:border-cyan-500/40 transition cursor-pointer"
                      onClick={() => {
                        onSelectIssue(issue);
                        onJumpToMap();
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400">
                          {issue.category}
                        </span>
                        <span className="text-[10px] text-cyan-400 font-bold">▲ {issue.upvotes}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 line-clamp-2">{issue.title}</h4>
                      <p className="text-[10px] text-slate-400 truncate">📍 {issue.ward}</p>
                    </div>
                  ))}
                  {colIssues.length === 0 && (
                    <div className="h-full flex items-center justify-center text-[11px] text-slate-600 py-12">
                      No incidents in this stage
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
