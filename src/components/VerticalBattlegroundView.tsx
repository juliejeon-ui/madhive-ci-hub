import React, { useState, useMemo } from 'react';
import { 
  ShieldAlert, 
  Search, 
  Flame, 
  Check, 
  Copy, 
  Sparkles, 
  Building2, 
  ArrowUpRight, 
  Filter, 
  Tag, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  Zap, 
  Target, 
  Compass,
  Vote,
  Store,
  Car,
  ShoppingBag,
  Layers,
  HelpCircle,
  PlusCircle,
  X,
  Send,
  Loader2
} from 'lucide-react';
import { VerticalThreatItem, VerticalSector, VerticalSectorSummary } from '../types';
import { VERTICAL_THREAT_TABLE, VERTICAL_SECTOR_SUMMARIES, FILTER_KEYWORDS } from '../data/verticalBattleground';

interface VerticalBattlegroundViewProps {
  onSelectCompetitor: (competitorId: string) => void;
  onOpenBattlePlan: (competitorId: string, competitorName: string) => void;
}

export const VerticalBattlegroundView: React.FC<VerticalBattlegroundViewProps> = ({
  onSelectCompetitor,
  onOpenBattlePlan
}) => {
  const [threats, setThreats] = useState<VerticalThreatItem[]>(() => {
    const saved = localStorage.getItem('madhive_vertical_threats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return VERTICAL_THREAT_TABLE;
      }
    }
    return VERTICAL_THREAT_TABLE;
  });

  const [selectedSector, setSelectedSector] = useState<string>('ALL');
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedThreatId, setExpandedThreatId] = useState<string | null>(null);
  const [copiedScriptId, setCopiedScriptId] = useState<string | null>(null);

  // AI Analyzer Modal State
  const [isAnalyzerModalOpen, setIsAnalyzerModalOpen] = useState(false);
  const [analyzerSector, setAnalyzerSector] = useState<VerticalSector>('Political');
  const [analyzerCompetitor, setAnalyzerCompetitor] = useState('StackAdapt');
  const [analyzerCapability, setAnalyzerCapability] = useState('');
  const [analyzerContext, setAnalyzerContext] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedResult, setAnalyzedResult] = useState<VerticalThreatItem | null>(null);

  const handleCopyTalkTrack = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedScriptId(id);
    setTimeout(() => setCopiedScriptId(null), 2500);
  };

  const filteredThreats = useMemo(() => {
    return threats.filter((item) => {
      // Sector filter
      if (selectedSector !== 'ALL' && item.vertical !== selectedSector) return false;

      // Severity Tag filter
      if (selectedTag !== 'ALL' && item.tag !== selectedTag) return false;

      // Keyword chip filter
      if (selectedKeyword) {
        const matchesKeyword = item.keywords.some((k) =>
          k.toLowerCase().includes(selectedKeyword.toLowerCase())
        );
        if (!matchesKeyword) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inVertical = item.vertical.toLowerCase().includes(q);
        const inComp = item.competitorName.toLowerCase().includes(q);
        const inCap = item.newCapability.toLowerCase().includes(q);
        const inThreat = item.theThreat.toLowerCase().includes(q);
        const inCounter = item.madhiveCounterMove.toLowerCase().includes(q);
        const inWeakness = item.pdfWeaknessExploited.toLowerCase().includes(q);
        const inKeywords = item.keywords.some((k) => k.toLowerCase().includes(q));

        if (!inVertical && !inComp && !inCap && !inThreat && !inCounter && !inWeakness && !inKeywords) {
          return false;
        }
      }

      return true;
    });
  }, [threats, selectedSector, selectedTag, selectedKeyword, searchQuery]);

  const handleRunAiAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!analyzerCapability.trim()) return;

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/ci/analyze-vertical-threat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vertical: analyzerSector,
          competitorName: analyzerCompetitor,
          newCapability: analyzerCapability,
          dealContext: analyzerContext
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.threatAnalysis) {
          const newThreat: VerticalThreatItem = {
            id: `vt-ai-${Date.now()}`,
            vertical: data.threatAnalysis.vertical as VerticalSector,
            competitorId: analyzerCompetitor.toLowerCase().replace(/\s+/g, ''),
            competitorName: data.threatAnalysis.competitorName || analyzerCompetitor,
            newCapability: data.threatAnalysis.newCapability,
            pdfWeaknessExploited: data.threatAnalysis.pdfWeaknessExploited,
            theThreat: data.threatAnalysis.theThreat,
            madhiveCounterMove: data.threatAnalysis.madhiveCounterMove,
            tag: data.threatAnalysis.tag as 'CRITICAL' | 'WATCH',
            keywords: data.threatAnalysis.keywords || ['Local Attribution'],
            localDnaMoat: data.threatAnalysis.localDnaMoat || 'Made for Local Architecture',
            dateIdentified: new Date().toISOString().split('T')[0],
            repTalkTrackSnippet: data.threatAnalysis.repTalkTrackSnippet
          };

          setAnalyzedResult(newThreat);
        }
      }
    } catch (err) {
      console.error('Error analyzing vertical threat:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveAnalyzedThreat = () => {
    if (analyzedResult) {
      const updated = [analyzedResult, ...threats];
      setThreats(updated);
      localStorage.setItem('madhive_vertical_threats', JSON.stringify(updated));
      setIsAnalyzerModalOpen(false);
      setAnalyzedResult(null);
      setAnalyzerCapability('');
      setAnalyzerContext('');
    }
  };

  const getSectorIcon = (sector: VerticalSector) => {
    switch (sector) {
      case 'Political':
        return <Vote className="w-4 h-4 text-[#291036]" />;
      case 'Franchise / Multi-Location':
        return <Store className="w-4 h-4 text-[#291036]" />;
      case 'Automotive':
        return <Car className="w-4 h-4 text-[#291036]" />;
      case 'Retail Media':
        return <ShoppingBag className="w-4 h-4 text-[#291036]" />;
      default:
        return <Layers className="w-4 h-4 text-[#291036]" />;
    }
  };

  return (
    <div className="space-y-6 text-[#291036]">
      {/* Header Banner - Madhive Bento Style */}
      <div className="bg-white rounded-2xl p-6 border border-[#EEDEEB] shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-[#FFF5FA] border border-[#FF9BD3]/40 text-[#291036]">
                <Target className="w-5 h-5 text-[#291036]" />
              </span>
              <h2 className="text-xl font-black tracking-tight text-[#291036]">
                Vertical Battleground Protocol (2026)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5A4363] font-medium leading-relaxed">
              Deep-dive capability matrix for high-stakes verticals: <span className="font-bold text-[#291036]">Political</span>, <span className="font-bold text-[#291036]">Franchise / Multi-location</span>, <span className="font-bold text-[#291036]">Automotive</span>, and <span className="font-bold text-[#291036]">Retail Media</span>. Cross-references 2026 Competitive Deck weaknesses to arm reps with the unassailable <span className="font-black text-[#291036]">"Local DNA"</span> counter-punch.
            </p>
          </div>

          {/* Quick Actions & AI Analyzer Trigger */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="bg-[#FAF6F8] rounded-2xl px-4 py-3 border border-[#EEDEEB] text-xs space-y-1">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#856E8E] font-medium">Protocol Rules:</span>
                <span className="font-black text-[#291036]">4 Sectors Tracked</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#856E8E] font-medium">Critical Threats:</span>
                <span className="font-black text-red-700">
                  {threats.filter((t) => t.tag === 'CRITICAL').length} Active
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsAnalyzerModalOpen(true)}
              className="flex items-center gap-2 px-4 py-3 bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] rounded-xl text-xs font-black shadow-xs transition active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-[#FF9BD3]" />
              Analyze New Vertical Move (AI)
            </button>
          </div>
        </div>
      </div>

      {/* 4 Sector Briefing Cards - Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {VERTICAL_SECTOR_SUMMARIES.map((sector) => {
          const sectorThreatCount = threats.filter((t) => t.vertical === sector.vertical).length;
          const isSelected = selectedSector === sector.vertical;

          return (
            <div
              key={sector.vertical}
              onClick={() => setSelectedSector(isSelected ? 'ALL' : sector.vertical)}
              className={`cursor-pointer rounded-2xl p-5 border transition flex flex-col justify-between space-y-4 ${
                isSelected
                  ? 'bg-[#FFF5FA] border-[#291036] shadow-sm'
                  : 'bg-white border-[#EEDEEB] hover:border-[#291036]/40 shadow-xs'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-[#FAF6F8] border border-[#EEDEEB]">
                      {getSectorIcon(sector.vertical)}
                    </span>
                    <h3 className="font-black text-[#291036] text-sm">{sector.vertical}</h3>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black tracking-wider uppercase ${
                      sector.threatLevel === 'CRITICAL'
                        ? 'bg-red-50 text-red-800 border border-red-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {sector.threatLevel}
                  </span>
                </div>

                <p className="text-[11px] text-[#5A4363] leading-relaxed font-medium line-clamp-3">
                  {sector.strategicContext}
                </p>

                {/* Key Stats Row */}
                <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-[#EFE4EE]">
                  {sector.keyStats.map((stat, idx) => (
                    <div key={idx} className="bg-[#FAF6F8] p-1.5 rounded-lg border border-[#EEDEEB] text-center">
                      <span className="text-[9px] uppercase font-bold text-[#856E8E] block truncate">{stat.label}</span>
                      <span className="text-[11px] font-black text-[#291036] truncate block">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#EFE4EE] flex items-center justify-between text-[11px]">
                <span className="text-[#856E8E] font-semibold">{sectorThreatCount} Moves Documented</span>
                <span className="font-black text-[#291036] flex items-center gap-0.5">
                  {isSelected ? 'Viewing Sector' : 'Filter Sector'} <ArrowUpRight className="w-3 h-3 text-[#FF9BD3]" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter & Search Bar - Bento Compartment */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] p-4 sm:p-5 shadow-xs space-y-3.5">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#856E8E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vertical threat matrix by capability, competitor, weakness, or talk-track..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAF6F8] border border-[#EEDEEB] text-xs sm:text-sm text-[#291036] rounded-xl placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
            />
          </div>

          {/* Sector Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#856E8E] font-bold">Sector:</span>
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl px-3 py-2 text-xs font-bold text-[#291036] focus:outline-none focus:border-[#291036]"
            >
              <option value="ALL">All 4 Sectors</option>
              <option value="Political">Political</option>
              <option value="Franchise / Multi-Location">Franchise / Multi-Location</option>
              <option value="Automotive">Automotive</option>
              <option value="Retail Media">Retail Media</option>
            </select>
          </div>

          {/* Tag Filter */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#856E8E] font-bold">Tag:</span>
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl px-3 py-2 text-xs font-bold text-[#291036] focus:outline-none focus:border-[#291036]"
            >
              <option value="ALL">All Threat Levels</option>
              <option value="CRITICAL">CRITICAL Only</option>
              <option value="WATCH">WATCH Only</option>
            </select>
          </div>
        </div>

        {/* Required Filter Keyword Chips Bar */}
        <div className="pt-2 border-t border-[#EFE4EE] flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          <span className="text-[11px] font-black uppercase tracking-wider text-[#856E8E] whitespace-nowrap flex items-center gap-1">
            <Tag className="w-3 h-3 text-[#856E8E]" />
            Keyword Filters:
          </span>
          {FILTER_KEYWORDS.map((kw) => {
            const isKwSelected = selectedKeyword === kw;
            return (
              <button
                key={kw}
                onClick={() => setSelectedKeyword(isKwSelected ? null : kw)}
                className={`text-xs px-2.5 py-1 rounded-lg font-bold transition whitespace-nowrap flex items-center gap-1 ${
                  isKwSelected
                    ? 'bg-[#291036] text-[#FDFCFA] shadow-xs'
                    : 'bg-[#FAF6F8] text-[#5A4363] hover:text-[#291036] border border-[#EEDEEB] hover:bg-[#F3EBF2]'
                }`}
              >
                <span>{kw}</span>
                {isKwSelected && <X className="w-3 h-3 text-[#FF9BD3]" />}
              </button>
            );
          })}
          {selectedKeyword && (
            <button
              onClick={() => setSelectedKeyword(null)}
              className="text-xs text-[#856E8E] hover:text-[#291036] font-bold underline whitespace-nowrap ml-2"
            >
              Clear Keyword
            </button>
          )}
        </div>
      </div>

      {/* Main Vertical Threat Table Container */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#EEDEEB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 bg-[#FAF6F8]">
          <div className="flex items-center gap-2">
            <h3 className="font-black text-[#291036] text-base">
              Vertical Threat Intelligence Table
            </h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-white border border-[#EEDEEB] font-bold text-[#5A4363]">
              {filteredThreats.length} Moves Active
            </span>
          </div>
          <span className="text-xs text-[#856E8E] font-medium">
            Cross-referenced against 2026 Competitive Deck & Field Reports
          </span>
        </div>

        {filteredThreats.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="p-3 rounded-2xl bg-[#FAF6F8] text-[#856E8E] inline-block">
              <Search className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-[#291036]">No vertical threats matching criteria</h4>
            <p className="text-xs text-[#5A4363]">Try clearing your search query or keyword chips.</p>
            <button
              onClick={() => {
                setSelectedSector('ALL');
                setSelectedTag('ALL');
                setSelectedKeyword(null);
                setSearchQuery('');
              }}
              className="px-3 py-1.5 bg-[#291036] text-[#FDFCFA] rounded-xl text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#EEDEEB]">
            {filteredThreats.map((threat) => {
              const isExpanded = expandedThreatId === threat.id;
              const isCopied = copiedScriptId === threat.id;

              return (
                <div
                  key={threat.id}
                  id={`threat-row-${threat.id}`}
                  className="p-5 sm:p-6 hover:bg-[#FAF6F8]/60 transition space-y-4"
                >
                  {/* Top Summary Bar */}
                  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {/* Vertical Badge */}
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FAF6F8] border border-[#EEDEEB] text-xs font-black text-[#291036]">
                        {getSectorIcon(threat.vertical)}
                        <span>{threat.vertical}</span>
                      </span>

                      {/* Competitor Pill */}
                      <button
                        onClick={() => onSelectCompetitor(threat.competitorId)}
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#EEDEEB] text-xs font-black text-[#291036] hover:bg-[#F3EBF2] transition flex items-center gap-1"
                        title="View Full Competitor Battlecard"
                      >
                        <Building2 className="w-3.5 h-3.5 text-[#291036]" />
                        <span>{threat.competitorName}</span>
                      </button>

                      {/* Severity Tag */}
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider ${
                          threat.tag === 'CRITICAL'
                            ? 'bg-red-50 text-red-800 border border-red-200 flex items-center gap-1'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {threat.tag === 'CRITICAL' && <Flame className="w-3 h-3 text-red-600" />}
                        {threat.tag}
                      </span>

                      {threat.deckSlideRef && (
                        <span className="text-[11px] font-mono text-[#856E8E] font-semibold">
                          Deck Slide #{threat.deckSlideRef} Reference
                        </span>
                      )}
                    </div>

                    {/* Quick Rep Action Buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleCopyTalkTrack(
                            threat.id,
                            threat.repTalkTrackSnippet || threat.madhiveCounterMove
                          )
                        }
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-black rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] shadow-xs transition"
                        title="Copy rep talk-track script"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#FF9BD3]" />
                            <span className="text-[#FF9BD3]">Script Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#FF9BD3]" />
                            <span>Copy Talk-Track</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => onOpenBattlePlan(threat.competitorId, threat.competitorName)}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-xl bg-[#FAF6F8] hover:bg-[#F3EBF2] border border-[#EEDEEB] text-[#291036] transition"
                        title="Generate Custom Sales Battle Plan"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#FF9BD3]" />
                        <span>Battle Plan</span>
                      </button>

                      <button
                        onClick={() => setExpandedThreatId(isExpanded ? null : threat.id)}
                        className="p-1.5 rounded-lg text-[#856E8E] hover:text-[#291036] hover:bg-[#FAF6F8] border border-transparent"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* 3-Column Core Threat Matrix Breakdown */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
                    {/* 1. New Capability (Move) */}
                    <div className="lg:col-span-4 bg-[#FAF6F8] p-4 rounded-xl border border-[#EEDEEB] space-y-1.5">
                      <span className="font-black text-[#291036] text-[10px] uppercase tracking-wider block">
                        1. The Vertical Move (New Capability)
                      </span>
                      <p className="text-xs text-[#291036] font-bold leading-snug">
                        {threat.newCapability}
                      </p>
                    </div>

                    {/* 2. The Threat (Why it hurts How We Win) */}
                    <div className="lg:col-span-4 bg-red-50/50 p-4 rounded-xl border border-red-200 space-y-1.5">
                      <span className="font-black text-red-800 text-[10px] uppercase tracking-wider block">
                        2. The Threat (Why This Hurts Our "How We Win")
                      </span>
                      <p className="text-xs text-[#5A4363] font-medium leading-relaxed">
                        {threat.theThreat}
                      </p>
                    </div>

                    {/* 3. Madhive Counter-Move (The Local DNA Counter) */}
                    <div className="lg:col-span-4 bg-emerald-50/50 p-4 rounded-xl border border-emerald-200 space-y-1.5">
                      <span className="font-black text-emerald-800 text-[10px] uppercase tracking-wider block">
                        3. The "Local DNA" Counter-Move
                      </span>
                      <p className="text-xs text-[#291036] font-bold leading-relaxed">
                        {threat.madhiveCounterMove}
                      </p>
                    </div>
                  </div>

                  {/* Expanded Deep Dive Section (Cross-Reference PDF Weakness & Verbatim Script) */}
                  {isExpanded && (
                    <div className="bg-[#FAF6F8] rounded-xl p-4 border border-[#EEDEEB] space-y-3.5 mt-2 animate-in fade-in duration-150 text-xs">
                      {/* Cross-Reference PDF Weakness */}
                      <div className="bg-white p-3.5 rounded-lg border border-[#EEDEEB]">
                        <span className="font-black text-[#291036] text-[11px] block mb-1">
                          📄 2026 Competitive Deck Weakness Cross-Reference:
                        </span>
                        <p className="text-[#5A4363] font-medium leading-relaxed">
                          {threat.pdfWeaknessExploited}
                        </p>
                      </div>

                      {/* Rep Verbatim Sales Script */}
                      {threat.repTalkTrackSnippet && (
                        <div className="bg-[#FFF5FA] p-3.5 rounded-lg border border-[#FF9BD3]/40">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-black text-[#291036] text-[11px]">
                              🎙️ Verbatim Sales Rep Talk-Track:
                            </span>
                            <span className="text-[10px] font-bold text-[#856E8E]">Field Tested</span>
                          </div>
                          <p className="text-[#291036] font-semibold italic leading-relaxed">
                            {threat.repTalkTrackSnippet}
                          </p>
                        </div>
                      )}

                      {/* Local DNA Moat Anchor */}
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="font-bold text-[#856E8E]">Local DNA Moat Anchor:</span>
                        <span className="font-black text-[#291036] bg-white px-2.5 py-1 rounded-md border border-[#EEDEEB]">
                          {threat.localDnaMoat}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Keywords Tag Strip */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-[#EFE4EE]">
                    <span className="text-[10px] uppercase font-bold text-[#856E8E]">Keywords:</span>
                    {threat.keywords.map((k) => (
                      <span
                        key={k}
                        onClick={() => setSelectedKeyword(k)}
                        className="cursor-pointer text-[11px] px-2 py-0.5 rounded-md bg-[#FAF6F8] text-[#5A4363] hover:text-[#291036] hover:bg-[#F3EBF2] border border-[#EEDEEB] font-semibold"
                      >
                        #{k}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* AI Vertical Threat Analyzer Modal */}
      {isAnalyzerModalOpen && (
        <div className="fixed inset-0 bg-[#291036]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#EEDEEB] shadow-2xl max-w-2xl w-full p-6 space-y-4 text-[#291036] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#EEDEEB]">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-xl bg-[#FFF5FA] border border-[#FF9BD3]/40 text-[#291036]">
                  <Sparkles className="w-5 h-5 text-[#291036]" />
                </span>
                <div>
                  <h3 className="text-lg font-black text-[#291036]">
                    AI Vertical Battleground Analyzer
                  </h3>
                  <p className="text-xs text-[#5A4363]">
                    Execute the 4-step protocol on any competitor move or press release
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsAnalyzerModalOpen(false);
                  setAnalyzedResult(null);
                }}
                className="text-[#856E8E] hover:text-[#291036] p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!analyzedResult ? (
              <form onSubmit={handleRunAiAnalysis} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#291036] font-bold mb-1">Vertical Sector</label>
                    <select
                      value={analyzerSector}
                      onChange={(e) => setAnalyzerSector(e.target.value as VerticalSector)}
                      className="w-full p-2.5 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] font-bold focus:outline-none focus:border-[#291036]"
                    >
                      <option value="Political">Political</option>
                      <option value="Franchise / Multi-Location">Franchise / Multi-Location</option>
                      <option value="Automotive">Automotive</option>
                      <option value="Retail Media">Retail Media</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#291036] font-bold mb-1">Competitor Name</label>
                    <input
                      type="text"
                      required
                      value={analyzerCompetitor}
                      onChange={(e) => setAnalyzerCompetitor(e.target.value)}
                      placeholder="e.g. StackAdapt, Simpli.fi, The Trade Desk..."
                      className="w-full p-2.5 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] font-bold focus:outline-none focus:border-[#291036]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#291036] font-bold mb-1">
                    Describe the New Capability / Vertical Move:
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={analyzerCapability}
                    onChange={(e) => setAnalyzerCapability(e.target.value)}
                    placeholder="e.g. 'StackAdapt announced a dedicated Political Action Desk with TargetSmart integration and automated disclaimer compliance for down-ballot races.'"
                    className="w-full p-3 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036] font-medium text-xs leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-[#291036] font-bold mb-1">
                    Deal Context / Notes (Optional):
                  </label>
                  <input
                    type="text"
                    value={analyzerContext}
                    onChange={(e) => setAnalyzerContext(e.target.value)}
                    placeholder="e.g. Facing them in active congressional PAC RFP or local QSR multi-unit pitch"
                    className="w-full p-2.5 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
                  />
                </div>

                <div className="pt-3 border-t border-[#EEDEEB] flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAnalyzerModalOpen(false)}
                    className="px-4 py-2 text-[#856E8E] font-bold hover:text-[#291036]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isAnalyzing || !analyzerCapability.trim()}
                    className="flex items-center gap-2 px-5 py-2.5 bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] font-black rounded-xl shadow-xs transition disabled:opacity-50"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#FF9BD3]" />
                        <span>Cross-Referencing 2026 Deck...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 text-[#FF9BD3]" />
                        <span>Run Vertical Analysis</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              /* Analyzed Result View */
              <div className="space-y-4 text-xs animate-in fade-in duration-200">
                <div className="p-4 rounded-xl bg-[#FFF5FA] border border-[#FF9BD3]/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-[#291036] text-xs">
                      {analyzedResult.competitorName} • {analyzedResult.vertical}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        analyzedResult.tag === 'CRITICAL'
                          ? 'bg-red-50 text-red-800 border border-red-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {analyzedResult.tag}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#291036]">{analyzedResult.newCapability}</p>
                </div>

                {/* 4 Protocol Breakdowns */}
                <div className="space-y-3">
                  <div className="bg-[#FAF6F8] p-3 rounded-lg border border-[#EEDEEB]">
                    <span className="font-black text-[#291036] block mb-1">
                      1. Cross-Reference PDF Weakness:
                    </span>
                    <p className="text-[#5A4363] font-medium leading-relaxed">
                      {analyzedResult.pdfWeaknessExploited}
                    </p>
                  </div>

                  <div className="bg-red-50/60 p-3 rounded-lg border border-red-200">
                    <span className="font-black text-red-800 block mb-1">
                      2. The Threat (Why This Hurts Our "How We Win"):
                    </span>
                    <p className="text-[#5A4363] font-medium leading-relaxed">
                      {analyzedResult.theThreat}
                    </p>
                  </div>

                  <div className="bg-emerald-50/60 p-3 rounded-lg border border-emerald-200">
                    <span className="font-black text-emerald-800 block mb-1">
                      3. The "Local DNA" Counter-Move:
                    </span>
                    <p className="text-[#291036] font-bold leading-relaxed">
                      {analyzedResult.madhiveCounterMove}
                    </p>
                  </div>

                  {analyzedResult.repTalkTrackSnippet && (
                    <div className="bg-[#FFF5FA] p-3 rounded-lg border border-[#FF9BD3]/40">
                      <span className="font-black text-[#291036] block mb-1">
                        4. Verbatim Sales Rep Talk-Track:
                      </span>
                      <p className="text-[#291036] font-semibold italic leading-relaxed">
                        "{analyzedResult.repTalkTrackSnippet}"
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#EEDEEB] flex items-center justify-between gap-2">
                  <button
                    onClick={() => setAnalyzedResult(null)}
                    className="px-4 py-2 text-[#856E8E] font-bold hover:text-[#291036]"
                  >
                    ← Edit Inputs
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        handleCopyTalkTrack(
                          'modal-result',
                          analyzedResult.repTalkTrackSnippet || analyzedResult.madhiveCounterMove
                        )
                      }
                      className="px-4 py-2 bg-[#FAF6F8] hover:bg-[#F3EBF2] border border-[#EEDEEB] text-[#291036] font-bold rounded-xl"
                    >
                      Copy Script
                    </button>
                    <button
                      onClick={handleSaveAnalyzedThreat}
                      className="px-4 py-2 bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] font-black rounded-xl shadow-xs"
                    >
                      Save to Vertical Threat Table
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
