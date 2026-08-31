import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  ExternalLink, 
  AlertTriangle, 
  Eye, 
  Info, 
  Sparkles, 
  Copy, 
  Check, 
  Bookmark, 
  BookmarkCheck, 
  SlidersHorizontal,
  ArrowUpRight,
  TrendingUp,
  MessageSquare,
  Building2,
  Calendar,
  Layers,
  ChevronDown
} from 'lucide-react';
import { Finding, PillarTag, SeverityTag, CICategory } from '../types';
import { COMPETITORS } from '../data/competitors';

interface FindingsFeedProps {
  findings: Finding[];
  onSelectCompetitor: (competitorId: string) => void;
  onBookmarkFinding: (findingId: string) => void;
  onOpenBattlePlanForCompetitor: (competitorId: string, competitorName: string) => void;
}

const ALL_PILLARS: PillarTag[] = [
  'Made for Local',
  'Fraud-Free Guarantee',
  'Pricing & Bidder',
  'Pitch-to-Pay Workflow',
  'Maverick AI',
  'Unconflicted Scale',
  'Attribution & Data',
  'Creative as a Service',
];

const CATEGORIES: CICategory[] = [
  'Product / AI',
  'Pricing & Commercial',
  'M&A / Partnerships',
  'Go-to-Market',
  'Leadership & Talent',
  'Supply & Inventory',
  'Attribution & Measurement',
];

export const FindingsFeed: React.FC<FindingsFeedProps> = ({
  findings,
  onSelectCompetitor,
  onBookmarkFinding,
  onOpenBattlePlanForCompetitor,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState<SeverityTag | 'ALL'>('ALL');
  const [selectedPillar, setSelectedPillar] = useState<PillarTag | 'ALL'>('ALL');
  const [selectedCompetitor, setSelectedCompetitor] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [onlyGenuinelyNew, setOnlyGenuinelyNew] = useState(true);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filtered Findings
  const filteredFindings = useMemo(() => {
    return findings.filter((f) => {
      // Search
      const matchesSearch =
        searchQuery === '' ||
        f.competitorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.whatChanged.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.whyItMatters.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.recommendedAction.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Severity
      const matchesSeverity = selectedSeverity === 'ALL' || f.severity === selectedSeverity;

      // Pillar
      const matchesPillar = selectedPillar === 'ALL' || f.pillarTags.includes(selectedPillar);

      // Competitor
      const matchesCompetitor = selectedCompetitor === 'ALL' || f.competitorId === selectedCompetitor;

      // Category
      const matchesCategory = selectedCategory === 'ALL' || f.category === selectedCategory;

      // Genuinely New toggle
      const matchesNew = !onlyGenuinelyNew || f.isGenuinelyNew;

      return matchesSearch && matchesSeverity && matchesPillar && matchesCompetitor && matchesCategory && matchesNew;
    });
  }, [findings, searchQuery, selectedSeverity, selectedPillar, selectedCompetitor, selectedCategory, onlyGenuinelyNew]);

  const handleCopyAction = (finding: Finding) => {
    const text = `[MADHIVE CI ACTION - ${finding.competitorName.toUpperCase()}]
Date: ${finding.date}
What Changed: ${finding.whatChanged}
Why it Matters: ${finding.whyItMatters}
Competitive Impact: ${finding.competitiveImpact} (${finding.severity})
Recommended Sales/Product Action: ${finding.recommendedAction}
Source: ${finding.sourceUrl}`;

    navigator.clipboard.writeText(text);
    setCopiedId(finding.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getSeverityBadge = (severity: SeverityTag) => {
    switch (severity) {
      case 'CRITICAL':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-black bg-red-50 text-red-700 border border-red-200">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
            CRITICAL
          </span>
        );
      case 'WATCH':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            WATCH
          </span>
        );
      case 'FYI':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
            FYI
          </span>
        );
    }
  };

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'Critical':
      case 'High':
        return <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-red-50 text-red-700 border border-red-200">{impact} Impact</span>;
      case 'Medium':
        return <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">Medium Impact</span>;
      default:
        return <span className="text-xs font-medium px-2 py-0.5 rounded-lg bg-[#FAF6F8] text-[#5A4363] border border-[#EFE4EE]">{impact} Impact</span>;
    }
  };

  return (
    <div className="space-y-6 text-[#291036]">
      {/* Feed Controls & Multi-Filter Bar - Bento Compartment */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#856E8E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search competitor changes, reasons why it matters, actions, or keywords..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#FAF6F8] border border-[#EEDEEB] text-[#291036] rounded-xl placeholder-[#856E8E] focus:outline-none focus:border-[#291036] focus:ring-1 focus:ring-[#291036] transition"
            />
          </div>

          {/* Quick Severity Tabs */}
          <div className="flex items-center gap-1.5 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0">
            <button
              onClick={() => setSelectedSeverity('ALL')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition whitespace-nowrap ${
                selectedSeverity === 'ALL'
                  ? 'bg-[#291036] text-[#FDFCFA] shadow-xs font-black'
                  : 'bg-[#FAF6F8] text-[#5A4363] hover:text-[#291036] border border-[#EEDEEB] hover:bg-[#F3EBF2]'
              }`}
            >
              All Signals ({findings.length})
            </button>
            <button
              onClick={() => setSelectedSeverity('CRITICAL')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition whitespace-nowrap ${
                selectedSeverity === 'CRITICAL'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              Critical ({findings.filter((f) => f.severity === 'CRITICAL').length})
            </button>
            <button
              onClick={() => setSelectedSeverity('WATCH')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition whitespace-nowrap ${
                selectedSeverity === 'WATCH'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              Watch ({findings.filter((f) => f.severity === 'WATCH').length})
            </button>
            <button
              onClick={() => setSelectedSeverity('FYI')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition whitespace-nowrap ${
                selectedSeverity === 'FYI'
                  ? 'bg-[#5A4363] text-white'
                  : 'bg-[#FAF6F8] text-[#856E8E] hover:text-[#291036] border border-[#EEDEEB] hover:bg-[#F3EBF2]'
              }`}
            >
              FYI ({findings.filter((f) => f.severity === 'FYI').length})
            </button>
          </div>
        </div>

        {/* Deep Filtering Row */}
        <div className="pt-3 border-t border-[#EFE4EE] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Competitor Dropdown */}
            <div className="flex items-center gap-1.5">
              <span className="text-[#856E8E] font-medium">Competitor:</span>
              <select
                value={selectedCompetitor}
                onChange={(e) => setSelectedCompetitor(e.target.value)}
                className="bg-[#FAF6F8] border border-[#EEDEEB] rounded-lg px-2.5 py-1 text-[#291036] font-bold focus:outline-none focus:border-[#291036]"
              >
                <option value="ALL">All 17 Competitors</option>
                {COMPETITORS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Dropdown */}
            <div className="flex items-center gap-1.5">
              <span className="text-[#856E8E] font-medium">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-[#FAF6F8] border border-[#EEDEEB] rounded-lg px-2.5 py-1 text-[#291036] font-bold focus:outline-none focus:border-[#291036]"
              >
                <option value="ALL">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Genuinely New Toggle */}
            <label className="flex items-center gap-1.5 cursor-pointer select-none text-[#5A4363] font-semibold bg-[#FAF6F8] px-2.5 py-1 rounded-lg border border-[#EEDEEB] hover:bg-[#F3EBF2] transition">
              <input
                type="checkbox"
                checked={onlyGenuinelyNew}
                onChange={(e) => setOnlyGenuinelyNew(e.target.checked)}
                className="rounded text-[#291036] focus:ring-[#291036] w-3.5 h-3.5 bg-white border-[#EEDEEB]"
              />
              <span>Surface Only Genuinely New Signals</span>
            </label>
          </div>

          {/* View Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-[#856E8E] font-mono font-medium">
              Showing {filteredFindings.length} of {findings.length} findings
            </span>
            <div className="flex items-center border border-[#EEDEEB] rounded-lg p-0.5 bg-[#FAF6F8]">
              <button
                onClick={() => setViewMode('cards')}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition ${
                  viewMode === 'cards' ? 'bg-[#291036] text-[#FDFCFA]' : 'text-[#5A4363] hover:text-[#291036]'
                }`}
              >
                Bento Cards
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition ${
                  viewMode === 'table' ? 'bg-[#291036] text-[#FDFCFA]' : 'text-[#5A4363] hover:text-[#291036]'
                }`}
              >
                Table View
              </button>
            </div>
          </div>
        </div>

        {/* How We Win Pillar Quick-Filter Pills */}
        <div className="pt-2 flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-black text-[#291036] uppercase tracking-wider mr-1">
            "How We Win" Pillars:
          </span>
          <button
            onClick={() => setSelectedPillar('ALL')}
            className={`text-xs px-2.5 py-0.5 rounded-full border transition ${
              selectedPillar === 'ALL'
                ? 'bg-[#291036] text-[#FDFCFA] border-[#291036] font-bold'
                : 'bg-[#FAF6F8] text-[#5A4363] border-[#EEDEEB] hover:bg-[#F3EBF2] hover:text-[#291036]'
            }`}
          >
            All Pillars
          </button>
          {ALL_PILLARS.map((pillar) => {
            const isSelected = selectedPillar === pillar;
            return (
              <button
                key={pillar}
                onClick={() => setSelectedPillar(isSelected ? 'ALL' : pillar)}
                className={`text-xs px-2.5 py-0.5 rounded-full border transition ${
                  isSelected
                    ? 'bg-[#FF9BD3] text-[#291036] border-[#FF9BD3] font-bold shadow-xs'
                    : 'bg-[#FAF6F8] text-[#5A4363] border-[#EEDEEB] hover:border-[#291036]/40 hover:text-[#291036]'
                }`}
              >
                {pillar}
              </button>
            );
          })}
        </div>
      </div>

      {/* Zero State */}
      {filteredFindings.length === 0 && (
        <div className="bg-white rounded-2xl border border-[#EEDEEB] p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#FAF6F8] text-[#291036] flex items-center justify-center mx-auto border border-[#EEDEEB]">
            <Filter className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#291036]">No matching competitive signals</h3>
          <p className="text-sm text-[#5A4363] max-w-md mx-auto">
            Try adjusting your search criteria, severity tags, or pillar filters to view competitor updates.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedSeverity('ALL');
              setSelectedPillar('ALL');
              setSelectedCompetitor('ALL');
              setSelectedCategory('ALL');
              setOnlyGenuinelyNew(false);
            }}
            className="px-4 py-2 text-xs font-bold bg-[#291036] text-[#FDFCFA] rounded-xl hover:bg-[#3d1a50] transition"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* View Mode 1: Bento Grid Cards View */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 gap-5">
          {filteredFindings.map((finding) => {
            const comp = COMPETITORS.find((c) => c.id === finding.competitorId);
            const isCopied = copiedId === finding.id;

            return (
              <div
                key={finding.id}
                id={`finding-card-${finding.id}`}
                className="bg-white rounded-2xl border border-[#EEDEEB] hover:border-[#291036]/30 transition shadow-xs hover:shadow-md p-5 sm:p-6 relative overflow-hidden"
              >
                {/* Severity indicator accent line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 ${
                    finding.severity === 'CRITICAL'
                      ? 'bg-red-500'
                      : finding.severity === 'WATCH'
                      ? 'bg-amber-400'
                      : 'bg-[#EEDEEB]'
                  }`}
                />

                {/* Card Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 flex-wrap">
                    <button
                      onClick={() => onSelectCompetitor(finding.competitorId)}
                      className="flex items-center gap-2 px-3 py-1 rounded-xl bg-[#FAF6F8] text-[#291036] hover:bg-[#F3EBF2] border border-[#EEDEEB] hover:border-[#291036]/40 transition text-xs font-bold shadow-xs group"
                    >
                      <Building2 className="w-3.5 h-3.5 text-[#291036]" />
                      <span>{finding.competitorName}</span>
                      <ArrowUpRight className="w-3 h-3 text-[#291036] opacity-0 group-hover:opacity-100 transition" />
                    </button>

                    <span className="text-xs text-[#856E8E] flex items-center gap-1 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-[#856E8E]" />
                      {finding.date}
                    </span>

                    <span className="text-xs px-2.5 py-0.5 rounded-lg bg-[#FAF6F8] text-[#5A4363] font-semibold border border-[#EEDEEB]">
                      {finding.category}
                    </span>

                    {finding.isGenuinelyNew && (
                      <span className="text-[11px] font-black px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                        NEW SIGNAL
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {getSeverityBadge(finding.severity)}
                    {getImpactBadge(finding.competitiveImpact)}
                    <button
                      onClick={() => onBookmarkFinding(finding.id)}
                      className="p-1 text-[#856E8E] hover:text-[#291036] transition"
                      title="Bookmark signal"
                    >
                      {finding.bookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-[#291036] fill-[#291036]" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* What Changed (Headline) */}
                <div className="mb-4">
                  <div className="text-[10px] font-black text-[#291036] uppercase tracking-wider mb-1">
                    Competitor & Change
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-[#291036] leading-snug">
                    {finding.whatChanged}
                  </h3>
                </div>

                {/* Bento Grid: Why It Matters, Competitive Impact & Recommended Action */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                  {/* Left Column: Why It Matters */}
                  <div className="bg-[#FAF6F8] p-4 rounded-xl border border-[#EFE4EE] flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-black text-[#291036] uppercase tracking-wider flex items-center gap-1 mb-2">
                        <TrendingUp className="w-3.5 h-3.5 text-[#291036]" />
                        Why It Matters to Madhive
                      </div>
                      <p className="text-xs sm:text-sm text-[#5A4363] leading-relaxed font-medium">
                        {finding.whyItMatters}
                      </p>
                    </div>
                  </div>

                  {/* Middle Column: Competitive Impact Analysis */}
                  <div className="bg-[#FAF6F8] p-4 rounded-xl border border-[#EFE4EE] flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-black text-[#5A4363] uppercase tracking-wider flex items-center gap-1 mb-2">
                        <Layers className="w-3.5 h-3.5 text-[#856E8E]" />
                        Competitive Impact
                      </div>
                      <p className="text-xs sm:text-sm text-[#5A4363] leading-relaxed font-medium">
                        {finding.impactDetails || `Rated as ${finding.competitiveImpact} impact on pipeline deals and positioning against ${finding.competitorName}.`}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Recommended Action Bento Compartment */}
                  <div className="bg-[#FFF5FA] p-4 rounded-xl border border-[#FF9BD3]/50 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="text-[10px] font-black text-[#291036] uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#FF9BD3]" />
                          Recommended Action
                        </div>
                        <button
                          onClick={() => handleCopyAction(finding)}
                          className="text-[11px] flex items-center gap-1 text-[#5A4363] hover:text-[#291036] transition font-bold"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-700 font-bold">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-[#291036] leading-relaxed font-semibold">
                        {finding.recommendedAction}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-[#FF9BD3]/30 flex justify-between items-center text-[10px]">
                      <a
                        href={finding.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#856E8E] hover:text-[#291036] underline flex items-center gap-1 transition font-bold"
                      >
                        <span>SOURCE: {finding.sourceTitle || 'TECH FEED'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Footer: Pillars & AI Battle Plan */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-[#EFE4EE]">
                  {/* Pillar Tags */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold text-[#856E8E] uppercase tracking-wider">How We Win Pillars:</span>
                    {finding.pillarTags.map((p) => (
                      <button
                        key={p}
                        onClick={() => setSelectedPillar(p)}
                        className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#FAF6F8] text-[#291036] border border-[#EEDEEB] hover:border-[#291036]/40 hover:bg-[#F3EBF2] transition"
                      >
                        {p}
                      </button>
                    ))}
                  </div>

                  {/* Right: Action */}
                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => onOpenBattlePlanForCompetitor(finding.competitorId, finding.competitorName)}
                      className="text-xs font-black px-3.5 py-1.5 rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] transition shadow-xs flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#FF9BD3]" />
                      AI Battle Plan
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* View Mode 2: Executive Bento Table View */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-2xl border border-[#EEDEEB] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF6F8] border-b border-[#EEDEEB] text-[#856E8E] uppercase font-black tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Severity</th>
                  <th className="py-3 px-4">Competitor</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">What Changed</th>
                  <th className="py-3 px-4">Why It Matters</th>
                  <th className="py-3 px-4">Recommended Action</th>
                  <th className="py-3 px-4 text-right">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE4EE]">
                {filteredFindings.map((finding) => (
                  <tr key={finding.id} className="hover:bg-[#FAF6F8] transition">
                    <td className="py-3 px-4 whitespace-nowrap">{getSeverityBadge(finding.severity)}</td>
                    <td className="py-3 px-4 whitespace-nowrap font-bold text-[#291036]">
                      <button
                        onClick={() => onSelectCompetitor(finding.competitorId)}
                        className="hover:text-[#291036] hover:underline text-left font-black"
                      >
                        {finding.competitorName}
                      </button>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap font-mono text-[#856E8E]">{finding.date}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-[#FAF6F8] text-[#5A4363] border border-[#EEDEEB] font-semibold text-[11px]">
                        {finding.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-[#291036] max-w-xs">{finding.whatChanged}</td>
                    <td className="py-3 px-4 text-[#5A4363] max-w-xs font-medium">{finding.whyItMatters}</td>
                    <td className="py-3 px-4 text-[#291036] font-semibold max-w-sm">{finding.recommendedAction}</td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <a
                        href={finding.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#291036] hover:underline inline-flex items-center gap-1 font-bold"
                      >
                        Source <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
