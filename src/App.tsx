 feat/8-viewport-clustering
import React, { useState, useEffect, useTransition, useCallback } from 'react';

 feat/5-export-incidents
import React, { useState, useEffect, useTransition } from 'react';
import { CivicIssue, IssueCategory, IssueStatus } from './types/issue';

import React, { useState, useEffect, useTransition, useRef } from 'react';
 main
import { CivicIssue, IssueStatus } from './types/issue';
 main
import { INITIAL_ISSUES } from './data/seedIssues';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { KpiMetricRow } from './components/KpiMetricRow';
import { IssueMap } from './components/IssueMap';
import { DetailPanel } from './components/DetailPanel';
import { ReportModal } from './components/ReportModal';
import { AnalyticsView } from './components/AnalyticsView';
import { IncidentFeedView } from './components/IncidentFeedView';
import { WardLeaderboardView } from './components/WardLeaderboardView';
import { DispatchKanbanView } from './components/DispatchKanbanView';
import { AuditPrView } from './components/AuditPrView';
import { matchesTimeframe, parseViewState, serializeViewState } from './utils/viewState';

import { withinViewport, type ViewportBounds } from './utils/viewport';

const STORAGE_KEY = 'civicpulse_mumbai_command_center_v3';

export default function App() {
  const [issues, setIssues] = useState<CivicIssue[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load issues', e);
    }
    return INITIAL_ISSUES;
  });

  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isInspectorPending, startInspectorTransition] = useTransition();
  const [activeTab, setActiveTab] = useState<string>('map');
  const [view, setView] = useState(() =>
    parseViewState(window.location.search, issues.map(issue => issue.id))
  );
  const [focusSelectedIssue, setFocusSelectedIssue] = useState(() =>
    new URLSearchParams(window.location.search).has('issue')
  );
  const { issueId: selectedIssueId, ward: selectedWard, category: categoryFilter, timeframe } = view;
  const setSelectedIssueId = (issueId: string | null) => {
    setFocusSelectedIssue(true);
    setView(previous => ({ ...previous, issueId }));
  };
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [severityFilter, setSeverityFilter] = useState<string>('All');
feat/8-viewport-clustering
  const [viewportBounds, setViewportBounds] = useState<ViewportBounds | null>(null);

  const [categoryFilter, setCategoryFilter] = useState<IssueCategory | 'all'>('all');
 main

  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);
  const [isPickingLocation, setIsPickingLocation] = useState<boolean>(false);
  const [pickedLocation, setPickedLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
    } catch (e) {
      console.error('Failed to save issues', e);
    }
  }, [issues]);

  useEffect(() => {
    setIsInitialLoading(false);
  }, []);

  // Replace rather than push so filter changes don't create extra history
  // entries; keep the rest of the URL (including its hash) intact.
  useEffect(() => {
    const location = window.location;
    const current = location.pathname + location.search + location.hash;
    const next = serializeViewState(location, view);
    if (current !== next) {
      window.history.replaceState(window.history.state, '', next);
    }
  }, [view]);

  useEffect(() => {
    const restoreView = () => {
      const restored = parseViewState(window.location.search, issues.map(issue => issue.id));
      setView(restored);
      setFocusSelectedIssue(true);
      setActiveTab('map');
    };
    window.addEventListener('popstate', restoreView);
    return () => window.removeEventListener('popstate', restoreView);
  }, [issues]);

  const selectedIssue = issues.find(i => i.id === selectedIssueId) || null;
 feat/8-viewport-clustering
  const selectIssue = useCallback((issue: CivicIssue) => {
    startInspectorTransition(() => setSelectedIssueId(issue.id));
  }, [startInspectorTransition]);

  const inspectorOpener = useRef<HTMLElement | null>(null);

  const selectIssue = (issue: CivicIssue) => {
  inspectorOpener.current = document.activeElement as HTMLElement;
  startInspectorTransition(() => setSelectedIssueId(issue.id));
};

const closeInspector = () => {
  setSelectedIssueId(null);
  const el = inspectorOpener.current;
  if (el && el !== document.body && el.isConnected) el.focus();
  else document.getElementById('incident-search')?.focus();
};
 main

  // Filter issues
  const now = Date.now();
  const filteredIssues = issues.filter(issue => {
    if (!withinViewport(issue, viewportBounds)) return false;
    if (selectedWard !== 'All Wards' && issue.ward !== selectedWard) return false;
    if (severityFilter !== 'All' && issue.severity !== severityFilter) return false;
    if (!matchesTimeframe(issue.createdAt, timeframe, now)) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = issue.title.toLowerCase().includes(q);
      const matchDesc = issue.description.toLowerCase().includes(q);
      const matchWard = issue.ward.toLowerCase().includes(q);
      const matchLandmark = issue.landmark?.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchWard && !matchLandmark) return false;
    }
    return true;
  });

 feat/8-viewport-clustering
  const categoryIssues = filteredIssues.filter(issue => categoryFilter === 'all' || issue.category === categoryFilter);

 feat/5-export-incidents
  // The map applies the category itself so that its chip counts stay correct.
  const feedIssues = filteredIssues.filter(
    issue => categoryFilter === 'all' || issue.category === categoryFilter
  );

  cost resetFilters = () => {
    setView(previous => ({ ...previous, ward: 'All Wards', category: 'all', timeframe: 'All' }));
    setSeverityFilter('All');
    setSearchQuery('');
    // The Reset button unmounts, so move focus somewhere useful.
    document.getElementById('incident-search')?.focus();
  };
 main
 main

  const handleUpvote = (id: string) => {
    setIssues(prev =>
      prev.map(i => (i.id === id ? { ...i, upvotes: i.upvotes + 1 } : i))
    );
  };

  const handleStatusChange = (id: string, newStatus: IssueStatus) => {
    setIssues(prev =>
      prev.map(i => (i.id === id ? { ...i, status: newStatus } : i))
    );
  };

  const handleAddComment = (issueId: string, text: string) => {
    setIssues(prev =>
      prev.map(i => {
        if (i.id !== issueId) return i;
        const newComment = {
          id: `comment-${Date.now()}`,
          author: '@swoc_contributor',
          text,
          timestamp: 'Just now'
        };
        return {
          ...i,
          comments: [...(i.comments || []), newComment]
        };
      })
    );
  };

  const handleAddEvidenceUrl = (issueId: string, url: string) => {
    setIssues(prev =>
      prev.map(i => (i.id === issueId ? { ...i, imageUrl: url } : i))
    );
  };

  const handleAddIssue = (issueData: Omit<CivicIssue, 'id' | 'createdAt' | 'upvotes' | 'comments'>) => {
    const newId = `issue-${Date.now()}`;
    const newIssue: CivicIssue = {
      ...issueData,
      id: newId,
      upvotes: 1,
      createdAt: new Date().toISOString(),
      assignedContributor: 'SWoC Contributor Pool',
      comments: []
    };
    setIssues(prev => [newIssue, ...prev]);
    setSelectedIssueId(newId);
    setActiveTab('map');
  };

  const handlePickLocation = useCallback((lat: number, lng: number) => {
    setPickedLocation({ lat, lng });
    setIsPickingLocation(false);
    setIsReportModalOpen(true);
 feat/8-viewport-clustering
  }, []);

  };
    useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || e.isComposing || e.repeat) return;
 main

      if (isReportModalOpen) return setIsReportModalOpen(false);
      if (isPickingLocation) {
        setIsPickingLocation(false);
        return setIsReportModalOpen(true);
      }
      const el = e.target as HTMLElement;
      if (el.matches('input, textarea, select')) return el.blur();
      if (activeTab === 'map' && selectedIssueId) closeInspector();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <div
      data-print-map={activeTab === 'map' ? 'true' : undefined}
      className="min-h-screen bg-slate-950 text-slate-100 flex font-sans selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden"
    >
      {/* Left Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-950">
        {/* Top Command Bar */}
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedWard={selectedWard}
          onWardChange={ward => setView(previous => ({ ...previous, ward }))}
          timeframe={timeframe}
          onTimeframeChange={timeframe => setView(previous => ({ ...previous, timeframe }))}
          severityFilter={severityFilter}
          onSeverityChange={setSeverityFilter}
          onOpenReportModal={() => setIsReportModalOpen(true)}
        />

        {/* Dynamic View Body */}
        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
          {activeTab === 'map' && (
            <>
              <h1 className="hidden print:block text-2xl font-black tracking-tight border-b pb-3">
                CivicPulse Ward Report
              </h1>

              <p className="hidden print:block text-xs font-semibold uppercase tracking-wider mb-2">
                City-wide summary (all wards)
              </p>

              {/* Executive KPI Metric Row */}
              <KpiMetricRow issues={categoryIssues} isLoading={isInitialLoading} scoped={!!viewportBounds || categoryFilter !== 'all' || selectedWard !== 'All Wards' || severityFilter !== 'All' || !!searchQuery.trim()} />

              {/* Main Split Workspace (65% Spatial Map / 35% Analytics & Inspector) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8">
                  <IssueMap
                    issues={filteredIssues}
                    selectedIssueId={selectedIssueId}
                    focusSelectedIssue={focusSelectedIssue}
                    selectedCategoryFilter={categoryFilter}
                    onCategoryChange={category => setView(previous => ({ ...previous, category }))}
                    onSelectIssue={selectIssue}
                    isPickingLocation={isPickingLocation}
                    onPickLocation={handlePickLocation}
                    pickedLocation={pickedLocation}
 feat/8-viewport-clustering
                    viewportBounds={viewportBounds}
                    onSearchArea={setViewportBounds}

 feat/5-export-incidents
                    selectedCategoryFilter={categoryFilter}
                    onCategoryChange={setCategoryFilter}

                    onResetFilters={resetFilters}
 main
 main
                  />
                </div>

                <div className="lg:col-span-4">
                  <DetailPanel
                    selectedIssue={selectedIssue}
                    isLoading={isInitialLoading || isInspectorPending}
                    onClose={() => setSelectedIssueId(null)}
                    onUpvote={handleUpvote}
                    onStatusChange={handleStatusChange}
                    onAddComment={handleAddComment}
                    onAddEvidenceUrl={handleAddEvidenceUrl}
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'analytics' && <AnalyticsView issues={issues} />}
          {activeTab === 'feed' && (
 feat/8-viewport-clustering
            <>
              {(viewportBounds || categoryFilter !== 'all') && (
                <div className="flex flex-wrap gap-3 items-center text-sm">
                  <span role="status">{categoryIssues.length} matching incidents{viewportBounds ? ' in searched area' : ''}{categoryFilter !== 'all' ? ' · ' + categoryFilter : ''}</span>
                  {viewportBounds && <button className="text-cyan-300 underline" onClick={() => setViewportBounds(null)}>Clear area filter</button>}
                  {categoryFilter !== 'all' && <button className="text-cyan-300 underline" onClick={() => setView(previous => ({ ...previous, category: 'all' }))}>Clear category filter</button>}
                </div>
              )}
              <IncidentFeedView
                issues={categoryIssues}
                onSelectIssue={selectIssue}
                onJumpToMap={() => setActiveTab('map')}
              />
            </>

            <IncidentFeedView
              issues={feedIssues}
              categoryFilter={categoryFilter}
              onClearCategory={() => setCategoryFilter('all')}
              onSelectIssue={selectIssue}
              onJumpToMap={() => setActiveTab('map')}
              onResetFilters={resetFilters}
            />
 main
          )}
          {activeTab === 'leaderboards' && <WardLeaderboardView />}
          {activeTab === 'dispatch' && (
            <DispatchKanbanView
              issues={issues}
              onStatusChange={handleStatusChange}
              onSelectIssue={selectIssue}
              onJumpToMap={() => setActiveTab('map')}
            />
          )}
          {activeTab === 'audit' && <AuditPrView />}
        </div>
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        onAddIssue={handleAddIssue}
        existingIssues={issues}
        isPickingLocation={isPickingLocation}
        setIsPickingLocation={setIsPickingLocation}
        pickedLocation={pickedLocation}
        setPickedLocation={setPickedLocation}
      />
    </div>
  );
}
