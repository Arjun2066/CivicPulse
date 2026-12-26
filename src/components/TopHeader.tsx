import React from 'react';
import { Search, MapPin, Calendar, Tag, PlusCircle, Bell, User } from 'lucide-react';

interface TopHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedWard: string;
  onWardChange: (ward: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  onOpenReportModal: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  searchQuery,
  onSearchChange,
  selectedWard,
  onWardChange,
  selectedCategory,
  onCategoryChange,
  onOpenReportModal
}) => {
  return (
    <header className="bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-6 py-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 select-none">
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-xl font-black text-slate-100 tracking-tight flex items-center gap-2">
          Civic Intelligence Dashboard
        </h1>
        <p className="text-xs text-slate-400 font-medium">
          Mumbai Hyperlocal Civic Issue, Pothole & Waterlogging Tracker
        </p>
      </div>

      {/* Center Search & Filters */}
      <div className="flex items-center gap-3 flex-wrap lg:flex-nowrap">
        {/* Search Input */}
        <div className="relative min-w-[260px] flex-1 lg:flex-initial">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search issues, wards, tags... (⌘K)"
            className="w-full pl-10 pr-12 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition shadow-inner"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700 font-mono">
            ⌘K
          </span>
        </div>

        {/* Ward Filter */}
        <div className="relative flex items-center bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300">
          <MapPin className="w-3.5 h-3.5 text-cyan-400 mr-2 shrink-0" />
          <select
            value={selectedWard}
            onChange={(e) => onWardChange(e.target.value)}
            className="bg-transparent focus:outline-none cursor-pointer text-slate-200"
          >
            <option value="All Wards">All Wards (24)</option>
            <option value="Powai (S Ward)">Powai (S Ward)</option>
            <option value="Kurla (L Ward)">Kurla (L Ward)</option>
            <option value="Bhandup (T Ward)">Bhandup (T Ward)</option>
            <option value="Ghatkopar (N Ward)">Ghatkopar (N Ward)</option>
            <option value="Mulund (T Ward)">Mulund (T Ward)</option>
            <option value="Andheri East (K/East)">Andheri East (K/East)</option>
          </select>
        </div>

        {/* Date Filter */}
        <div className="hidden xl:flex items-center bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300">
          <Calendar className="w-3.5 h-3.5 text-blue-400 mr-2 shrink-0" />
          <span>Last 30 Days</span>
        </div>

        {/* Category Filter */}
        <div className="relative hidden lg:flex items-center bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300">
          <Tag className="w-3.5 h-3.5 text-indigo-400 mr-2 shrink-0" />
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="bg-transparent focus:outline-none cursor-pointer text-slate-200"
          >
            <option value="all">Category: All</option>
            <option value="pothole">Pothole</option>
            <option value="waterlogging">Waterlogging</option>
            <option value="streetlight">Streetlight</option>
            <option value="drainage">Drainage</option>
            <option value="garbage">Garbage</option>
          </select>
        </div>
      </div>

      {/* Right Actions: Report button, notifications, avatar */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenReportModal}
          className="px-4 py-2 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/25 transition flex items-center gap-2 active:scale-95"
        >
          <PlusCircle className="w-4 h-4" /> Report New Issue
        </button>

        <div className="relative">
          <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition">
            <Bell className="w-4 h-4" />
          </button>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></span>
        </div>

        <div className="w-9 h-9 rounded-xl overflow-hidden border border-slate-700 shadow-md">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
            alt="User avatar"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};
