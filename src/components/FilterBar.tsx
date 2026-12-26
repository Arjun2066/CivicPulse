import React from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { IssueCategory, SortOption } from '../types/issue';
import { MUMBAI_WARDS } from '../data/seedIssues';

interface FilterBarProps {
  selectedCategory: IssueCategory | 'all';
  onSelectCategory: (cat: IssueCategory | 'all') => void;
  selectedWard: string;
  onSelectWard: (ward: string) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onResetFilters: () => void;
  totalFilteredCount: number;
}

const CATEGORIES: { label: string; value: IssueCategory | 'all' }[] = [
  { label: 'All Categories', value: 'all' },
  { label: 'Pothole', value: 'pothole' },
  { label: 'Waterlogging', value: 'waterlogging' },
  { label: 'Streetlight', value: 'streetlight' },
  { label: 'Drainage', value: 'drainage' },
  { label: 'Garbage', value: 'garbage' }
];

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedWard,
  onSelectWard,
  sortOption,
  onSortChange,
  searchQuery,
  onSearchChange,
  onResetFilters,
  totalFilteredCount
}) => {
  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-3">
      {/* Top Row: Search, Ward, Sort */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search issues by title, landmark, or description..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Ward filter dropdown */}
          <select
            value={selectedWard}
            onChange={(e) => onSelectWard(e.target.value)}
            className="px-3 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-blue-500 transition"
          >
            {MUMBAI_WARDS.map((ward) => (
              <option key={ward} value={ward}>{ward}</option>
            ))}
          </select>

          {/* Sort toggle */}
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="px-3 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-blue-500 transition"
          >
            <option value="upvotes">Most Upvoted</option>
            <option value="newest">Newest First</option>
          </select>

          {(selectedCategory !== 'all' || selectedWard !== 'All Wards' || searchQuery !== '') && (
            <button
              onClick={onResetFilters}
              title="Reset Filters"
              className="p-2.5 bg-slate-950/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 rounded-xl transition flex items-center justify-center"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider shrink-0 flex items-center gap-1">
          <SlidersHorizontal className="w-3 h-3" /> Category:
        </span>
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.value;
          return (
            <button
              key={cat.value}
              aria-pressed={isActive}
              onClick={() => onSelectCategory(cat.value)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition border ${
                isActive
                  ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/25'
                  : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
        <span className="ml-auto text-[11px] text-slate-500 font-medium whitespace-nowrap hidden sm:block">
          Showing <strong className="text-slate-300">{totalFilteredCount}</strong> issues
        </span>
      </div>
    </div>
  );
};
