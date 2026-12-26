import React from 'react';
import { AlertCircle, CheckCircle2, Clock, MapPin, Flame } from 'lucide-react';
import { CivicIssue } from '../types/issue';

interface WardSummaryStripProps {
  issues: CivicIssue[];
}

export const WardSummaryStrip: React.FC<WardSummaryStripProps> = ({ issues }) => {
  const totalReports = issues.length;
  const resolvedCount = issues.filter(i => i.status === 'resolved').length;
  const inProgressCount = issues.filter(i => i.status === 'in_progress').length;

  // Compute highest-severity ward (ward with most critical/high issues or highest total upvotes)
  const wardSeverityMap: Record<string, number> = {};
  issues.forEach(i => {
    const weight = i.severity === 'critical' ? 4 : i.severity === 'high' ? 3 : i.severity === 'medium' ? 2 : 1;
    wardSeverityMap[i.ward] = (wardSeverityMap[i.ward] || 0) + weight + i.upvotes / 10;
  });

  let topWard = 'Powai (S Ward)';
  let maxScore = -1;
  Object.entries(wardSeverityMap).forEach(([ward, score]) => {
    if (score > maxScore) {
      maxScore = score;
      topWard = ward;
    }
  });

  const stats = [
    {
      label: 'Total Reports',
      value: totalReports,
      icon: <AlertCircle className="w-4 h-4 text-blue-400" />,
      color: 'from-blue-600/20 to-blue-900/10 border-blue-500/30 text-blue-400'
    },
    {
      label: 'Resolved Issues',
      value: resolvedCount,
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
      color: 'from-emerald-600/20 to-emerald-900/10 border-emerald-500/30 text-emerald-400'
    },
    {
      label: 'In Progress',
      value: inProgressCount,
      icon: <Clock className="w-4 h-4 text-amber-400" />,
      color: 'from-amber-600/20 to-amber-900/10 border-amber-500/30 text-amber-400'
    },
    {
      label: 'Highest-Severity Ward',
      value: topWard.split(' ')[0],
      subvalue: topWard,
      icon: <Flame className="w-4 h-4 text-purple-400" />,
      color: 'from-purple-600/20 to-purple-900/10 border-purple-500/30 text-purple-400'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className={`bg-gradient-to-br ${stat.color} backdrop-blur-md border rounded-2xl p-4 flex items-center justify-between shadow-lg`}
        >
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
              {stat.label}
            </span>
            <div className="text-lg font-bold text-slate-100 flex items-baseline gap-1.5">
              {stat.value}
              {stat.subvalue && (
                <span className="text-[10px] text-slate-400 font-normal hidden sm:inline">
                  ({stat.subvalue})
                </span>
              )}
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 shadow-inner">
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
};
