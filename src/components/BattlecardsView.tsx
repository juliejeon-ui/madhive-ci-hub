import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Swords, 
  ShieldCheck, 
  AlertCircle, 
  Users, 
  Tv, 
  Cpu, 
  DollarSign, 
  HelpCircle, 
  ExternalLink, 
  Sparkles, 
  ArrowRight, 
  X, 
  CheckCircle2, 
  XCircle, 
  Copy, 
  Check, 
  Layers,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { CompetitorBattlecard, Finding } from '../types';
import { COMPETITORS } from '../data/competitors';
import { PARITY_FEATURES } from '../data/parity';

interface BattlecardsViewProps {
  selectedCompetitorId: string | null;
  onSelectCompetitor: (competitorId: string | null) => void;
  findings: Finding[];
  onOpenBattlePlan: (competitorId: string, competitorName: string) => void;
}

export const BattlecardsView: React.FC<BattlecardsViewProps> = ({
  selectedCompetitorId,
  onSelectCompetitor,
  findings,
  onOpenBattlePlan,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('ALL');
  const [detailTab, setDetailTab] = useState<'overview' | 'howwewin' | 'landmines' | 'pricing' | 'parity' | 'signals'>('overview');
  const [copiedQuestionId, setCopiedQuestionId] = useState<string | null>(null);

  // Selected battlecard object
  const activeCompetitor = useMemo(() => {
    if (!selectedCompetitorId) return null;
    return COMPETITORS.find((c) => c.id === selectedCompetitorId) || null;
  }, [selectedCompetitorId]);

  // Filtered Competitors
  const filteredCompetitors = useMemo(() => {
    return COMPETITORS.filter((c) => {
      const matchesSearch =
        searchQuery === '' ||
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.strengths.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        c.weaknesses.some((w) => w.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTier = selectedTier === 'ALL' || c.tier === selectedTier;

      return matchesSearch && matchesTier;
    });
  }, [searchQuery, selectedTier]);

  // Associated findings for active competitor
  const activeFindings = useMemo(() => {
    if (!activeCompetitor) return [];
    return findings.filter((f) => f.competitorId === activeCompetitor.id);
  }, [activeCompetitor, findings]);

  const handleCopyLandmine = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedQuestionId(id);
    setTimeout(() => setCopiedQuestionId(null), 2500);
  };

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case 'Tier 1 Mega DSP':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-[#291036] text-[#FF9BD3] border border-[#291036]">Tier 1 Mega DSP</span>;
      case 'Local & Broadcast Competitor':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FAF6F8] text-[#5A4363] border border-[#EEDEEB]">Local & Broadcast</span>;
      case 'Performance CTV Challenger':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">Performance CTV</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FAF6F8] text-[#856E8E] border border-[#EFE4EE]">Nascent / SMB</span>;
    }
  };

  return (
    <div className="space-y-6 text-[#291036]">
      {/* Search & Tier Filter Bar */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#856E8E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 17 battlecards by name, strengths, weaknesses, or AI tech..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#FAF6F8] border border-[#EEDEEB] text-[#291036] rounded-xl placeholder-[#856E8E] focus:outline-none focus:border-[#291036] focus:ring-1 focus:ring-[#291036]"
            />
          </div>

          {/* Tier Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {[
              { id: 'ALL', label: 'All 17 Competitors' },
              { id: 'Tier 1 Mega DSP', label: 'Tier 1 Giants (4)' },
              { id: 'Local & Broadcast Competitor', label: 'Local & Broadcast (5)' },
              { id: 'Performance CTV Challenger', label: 'Performance CTV (4)' },
              { id: 'Nascent & SMB Focused', label: 'Nascent & SMB (4)' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTier(t.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition whitespace-nowrap ${
                  selectedTier === t.id
                    ? 'bg-[#291036] text-[#FDFCFA] shadow-xs font-black'
                    : 'bg-[#FAF6F8] text-[#5A4363] hover:text-[#291036] border border-[#EEDEEB] hover:bg-[#F3EBF2]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of 17 Competitor Battlecards - Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCompetitors.map((comp) => {
          const compFindings = findings.filter((f) => f.competitorId === comp.id);
          const criticalAlerts = compFindings.filter((f) => f.severity === 'CRITICAL').length;

          return (
            <div
              key={comp.id}
              id={`battlecard-card-${comp.id}`}
              onClick={() => onSelectCompetitor(comp.id)}
              className="bg-white rounded-2xl border border-[#EEDEEB] hover:border-[#291036]/40 transition shadow-xs hover:shadow-md p-5 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Accent Strip */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: comp.accentColor || '#FF9BD3' }}
              />

              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-black text-[#291036] group-hover:text-[#291036] transition">
                        {comp.name}
                      </h3>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FAF6F8] text-[#5A4363] font-bold border border-[#EEDEEB]">
                        Slide #{comp.deckSlideNumber}
                      </span>
                    </div>
                    <p className="text-xs text-[#856E8E] line-clamp-1 mt-0.5">{comp.tagline}</p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-[#291036] bg-[#FFF5FA] px-2 py-0.5 rounded border border-[#FF9BD3]/40 font-mono">
                      {comp.winRateVsMadhive}% Win Rate
                    </span>
                  </div>
                </div>

                <div className="mb-3">{getTierBadge(comp.tier)}</div>

                {/* Key Strengths & Fatal Flaw Preview - Bento Compartments */}
                <div className="space-y-2.5 my-3 text-xs">
                  <div className="bg-[#FAF6F8] rounded-xl p-3 border border-[#EFE4EE]">
                    <span className="font-bold text-emerald-800 block mb-0.5 text-[10px] uppercase tracking-wider">Key Strength:</span>
                    <span className="text-[#5A4363] text-[11px] line-clamp-2 leading-relaxed font-medium">{comp.strengths[0]}</span>
                  </div>

                  <div className="bg-[#FAF6F8] rounded-xl p-3 border border-[#EFE4EE]">
                    <span className="font-bold text-red-700 block mb-0.5 text-[10px] uppercase tracking-wider">Fatal Flaw:</span>
                    <span className="text-[#5A4363] text-[11px] line-clamp-2 leading-relaxed font-medium">{comp.weaknesses[0]}</span>
                  </div>
                </div>

                {/* AI Tech & Live Watch Banner */}
                <div className="bg-[#FAF6F8] rounded-xl p-3 border border-[#EFE4EE] text-xs mb-3">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="font-bold text-[#291036] flex items-center gap-1 text-[10px] uppercase tracking-wider">
                      <Cpu className="w-3 h-3 text-[#291036]" />
                      AI Tech: {comp.aiTech.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#856E8E] line-clamp-1">{comp.aiTech.description}</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-[#EFE4EE] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[#856E8E] font-mono text-[11px] font-semibold">{compFindings.length} live signals</span>
                  {criticalAlerts > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 font-black text-[10px] flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse"></span>
                      {criticalAlerts} Critical
                    </span>
                  )}
                </div>

                <span className="flex items-center gap-1 text-[#291036] font-bold group-hover:translate-x-0.5 transition text-xs">
                  Open Battlecard <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Battlecard Detail Drawer / Modal - Bento Light Command Center */}
      {activeCompetitor && (
        <div className="fixed inset-0 bg-[#291036]/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div
            id="battlecard-detail-modal"
            className="bg-white rounded-2xl border border-[#EEDEEB] shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150 text-[#291036]"
          >
            {/* Modal Header */}
            <div className="bg-[#FAF6F8] text-[#291036] p-5 sm:p-6 border-b border-[#EEDEEB] flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-2xl font-black tracking-tight text-[#291036]">{activeCompetitor.name}</h2>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#291036] text-[#FF9BD3] font-bold">
                    {activeCompetitor.tier}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded bg-white font-mono text-[#5A4363] border border-[#EEDEEB] font-semibold">
                    2026 Competitive Deck Slide #{activeCompetitor.deckSlideNumber}
                  </span>
                </div>
                <p className="text-sm text-[#5A4363] font-semibold">{activeCompetitor.tagline}</p>
                <p className="text-xs text-[#856E8E] max-w-2xl">{activeCompetitor.whoTheyAre}</p>
              </div>

              <button
                onClick={() => onSelectCompetitor(null)}
                className="p-1.5 rounded-xl bg-white hover:bg-[#F3EBF2] text-[#856E8E] hover:text-[#291036] border border-[#EEDEEB] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Sub-Tabs */}
            <div className="bg-[#FAF6F8] border-b border-[#EEDEEB] px-5 flex items-center gap-2 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview & AI Tech', icon: Cpu },
                { id: 'howwewin', label: 'How We Win (Pillars)', icon: Swords },
                { id: 'landmines', label: `Landmines (${activeCompetitor.landmines.length})`, icon: HelpCircle },
                { id: 'pricing', label: 'Pricing & Deal Intel', icon: DollarSign },
                { id: 'parity', label: 'Feature Parity', icon: Layers },
                { id: 'signals', label: `Live Signals (${activeFindings.length})`, icon: TrendingUp },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = detailTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setDetailTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3.5 py-3 text-xs font-bold border-b-2 transition whitespace-nowrap ${
                      isActive
                        ? 'border-[#291036] text-[#291036] bg-white'
                        : 'border-transparent text-[#856E8E] hover:text-[#291036]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Modal Tab Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-[#291036] bg-white">
              {/* Tab 1: Overview & AI Tech */}
              {detailTab === 'overview' && (
                <div className="space-y-6">
                  {/* Strengths & Weaknesses Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EFE4EE]">
                      <h4 className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        Competitor Strengths
                      </h4>
                      <ul className="space-y-2 text-xs text-[#5A4363] font-medium">
                        {activeCompetitor.strengths.map((s, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EFE4EE]">
                      <h4 className="text-xs font-black uppercase tracking-wider text-red-700 flex items-center gap-1.5 mb-3">
                        <XCircle className="w-4 h-4 text-red-600" />
                        Competitor Weaknesses (Flaws)
                      </h4>
                      <ul className="space-y-2 text-xs text-[#5A4363] font-medium">
                        {activeCompetitor.weaknesses.map((w, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-red-600 font-bold">•</span>
                            <span>{w}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* AI Technology Breakdown */}
                  <div className="bg-[#FAF6F8] rounded-2xl p-5 border border-[#EFE4EE]">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className="text-sm font-black text-[#291036] flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-[#291036]" />
                        AI Technology: {activeCompetitor.aiTech.name}
                      </h4>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FFF5FA] text-[#291036] border border-[#FF9BD3]/40 font-bold">
                        {activeCompetitor.aiTech.currentMarketStatus}
                      </span>
                    </div>
                    <p className="text-xs text-[#5A4363] leading-relaxed mb-3 font-medium">
                      {activeCompetitor.aiTech.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeCompetitor.aiTech.capabilities.map((cap, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-bold px-2.5 py-1 rounded bg-white text-[#291036] border border-[#EEDEEB]"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Clients / Partners & Channels */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EFE4EE]">
                      <h4 className="text-xs font-black uppercase tracking-wider text-[#856E8E] flex items-center gap-1.5 mb-2.5">
                        <Users className="w-3.5 h-3.5 text-[#856E8E]" />
                        Known Clients & Partners
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {activeCompetitor.clientsPartners.map((client, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-[#EEDEEB] text-[#5A4363]"
                          >
                            {client}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EFE4EE]">
                      <h4 className="text-xs font-black uppercase tracking-wider text-[#856E8E] flex items-center gap-1.5 mb-2.5">
                        <Tv className="w-3.5 h-3.5 text-[#856E8E]" />
                        Channels & Products
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {activeCompetitor.channels.map((chan, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-[#EEDEEB] text-[#5A4363]"
                          >
                            {chan}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 2026 Deck Watch Notes */}
                  <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs">
                    <span className="font-bold text-amber-900 block mb-1">
                      2026 Strategic Watch Notes (Deck Priority):
                    </span>
                    <p className="text-amber-800 leading-relaxed font-medium">{activeCompetitor.watchNotes2026}</p>
                  </div>
                </div>
              )}

              {/* Tab 2: How We Win (Madhive vs Them) */}
              {detailTab === 'howwewin' && (
                <div className="space-y-4">
                  <div className="p-3.5 bg-[#FAF6F8] text-[#291036] rounded-2xl text-xs font-bold flex items-center justify-between border border-[#EEDEEB]">
                    <span>Direct positioning counters from Slide #{activeCompetitor.deckSlideNumber}</span>
                    <span className="font-black text-[#291036]">Madhive Advantage</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {activeCompetitor.howWeWin.corePillars.map((pillar, idx) => (
                      <div key={idx} className="bg-[#FAF6F8] rounded-2xl border border-[#EFE4EE] p-4 shadow-xs">
                        <div className="flex items-center gap-2 mb-1.5">
                          <CheckCircle2 className="w-4 h-4 text-[#291036]" />
                          <h4 className="text-sm font-black text-[#291036]">{pillar.title}</h4>
                        </div>
                        <p className="text-xs sm:text-sm text-[#5A4363] leading-relaxed pl-6 font-medium">
                          {pillar.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Landmines & Discovery Questions */}
              {detailTab === 'landmines' && (
                <div className="space-y-4">
                  <p className="text-xs text-[#856E8E] font-medium">
                    Use these targeted discovery questions in live sales calls to expose {activeCompetitor.name} flaws without sounding defensive.
                  </p>

                  {activeCompetitor.landmines.map((lm) => {
                    const isCopied = copiedQuestionId === lm.id;
                    return (
                      <div key={lm.id} className="bg-[#FAF6F8] rounded-2xl border border-[#EFE4EE] p-5 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="text-[10px] font-black text-[#291036] uppercase tracking-wider">
                              Discovery Question
                            </span>
                            <p className="text-sm font-bold text-[#291036] italic leading-snug">
                              "{lm.question}"
                            </p>
                          </div>
                          <button
                            onClick={() => handleCopyLandmine(lm.id, lm.question)}
                            className="p-2 rounded-xl bg-white border border-[#EEDEEB] hover:border-[#291036] text-[#5A4363] hover:text-[#291036] transition shrink-0"
                            title="Copy Question to Clipboard"
                          >
                            {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-[#EFE4EE]">
                          <div>
                            <span className="font-bold text-red-700 block mb-0.5">Why It Exposes Them:</span>
                            <p className="text-[#5A4363] font-medium">{lm.whyItExposesThem}</p>
                          </div>
                          <div>
                            <span className="font-bold text-[#291036] block mb-0.5">The Madhive Advantage:</span>
                            <p className="text-[#5A4363] font-medium">{lm.madhiveAdvantage}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Tab 4: Pricing & Deal Intel */}
              {detailTab === 'pricing' && (
                <div className="space-y-5 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#FAF6F8] p-4 rounded-2xl border border-[#EFE4EE]">
                      <span className="text-[#856E8E] font-bold uppercase block mb-1">Minimum Spend</span>
                      <span className="text-sm font-bold text-[#291036]">{activeCompetitor.pricing.minSpend}</span>
                    </div>

                    <div className="bg-[#FAF6F8] p-4 rounded-2xl border border-[#EFE4EE]">
                      <span className="text-[#856E8E] font-bold uppercase block mb-1">Estimated Take Rate / Margin</span>
                      <span className="text-sm font-bold text-[#291036]">{activeCompetitor.pricing.takeRateOrMargin}</span>
                    </div>

                    <div className="bg-[#FAF6F8] p-4 rounded-2xl border border-[#EFE4EE]">
                      <span className="text-[#856E8E] font-bold uppercase block mb-1">Contract Structure</span>
                      <span className="text-sm font-bold text-[#291036]">{activeCompetitor.pricing.contractModel}</span>
                    </div>

                    <div className="bg-[#FAF6F8] p-4 rounded-2xl border border-[#EFE4EE]">
                      <span className="text-[#856E8E] font-bold uppercase block mb-1">Layered / Hidden Fees</span>
                      <span className="text-sm font-bold text-[#291036]">{activeCompetitor.pricing.hiddenFees}</span>
                    </div>
                  </div>

                  <div className="bg-[#FAF6F8] p-4 rounded-2xl border border-[#EFE4EE]">
                    <span className="font-bold text-[#291036] block mb-1">Crowdsourced Field Intel Notes:</span>
                    <p className="text-[#5A4363] leading-relaxed font-medium">{activeCompetitor.pricing.fieldNotes}</p>
                  </div>
                </div>
              )}

              {/* Tab 5: Feature Parity Matrix */}
              {detailTab === 'parity' && (
                <div className="space-y-3">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border border-[#EEDEEB] rounded-xl overflow-hidden">
                      <thead className="bg-[#FAF6F8] text-[#856E8E] uppercase font-black tracking-wider text-[11px] border-b border-[#EEDEEB]">
                        <tr>
                          <th className="py-2.5 px-3">Capability</th>
                          <th className="py-2.5 px-3">Madhive Status</th>
                          <th className="py-2.5 px-3">{activeCompetitor.name} Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFE4EE] bg-white">
                        {PARITY_FEATURES.map((feat) => {
                          const compVal = activeCompetitor.featureParity[feat.id];
                          return (
                            <tr key={feat.id} className="hover:bg-[#FAF6F8]">
                              <td className="py-2 px-3">
                                <span className="font-bold text-[#291036] block">{feat.name}</span>
                                <span className="text-[11px] text-[#856E8E]">{feat.description}</span>
                              </td>
                              <td className="py-2 px-3 font-bold text-[#291036]">
                                <span className="px-2 py-0.5 rounded bg-[#FFF5FA] text-[#291036] border border-[#FF9BD3]/40 text-[11px] font-black">
                                  {feat.madhiveStatus}
                                </span>
                              </td>
                              <td className="py-2 px-3 font-semibold">
                                {compVal === true && <span className="text-emerald-700 font-bold">YES</span>}
                                {compVal === false && <span className="text-red-600 font-bold">NO</span>}
                                {compVal === 'Partial' && <span className="text-amber-700 font-bold">PARTIAL</span>}
                                {compVal === 'Beta' && <span className="text-[#291036] font-bold">BETA</span>}
                                {compVal === undefined && <span className="text-[#856E8E]">UNVERIFIED</span>}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 6: Linked Live Signals */}
              {detailTab === 'signals' && (
                <div className="space-y-3">
                  {activeFindings.length === 0 ? (
                    <div className="p-8 text-center bg-[#FAF6F8] rounded-2xl text-[#856E8E] text-xs border border-[#EEDEEB]">
                      No active signals logged specifically for {activeCompetitor.name} yet.
                    </div>
                  ) : (
                    activeFindings.map((f) => (
                      <div key={f.id} className="bg-[#FAF6F8] rounded-2xl border border-[#EFE4EE] p-4 space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-black text-[#291036] text-sm">{f.whatChanged}</span>
                          <span className="font-mono text-[#856E8E]">{f.date}</span>
                        </div>
                        <p className="text-[#5A4363] font-medium">{f.whyItMatters}</p>
                        <div className="p-2.5 bg-white border border-[#EEDEEB] rounded-xl text-[#291036] font-semibold">
                          Action: {f.recommendedAction}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-[#FAF6F8] p-4 border-t border-[#EEDEEB] flex items-center justify-between gap-3">
              <button
                onClick={() => onSelectCompetitor(null)}
                className="px-4 py-2 text-xs font-bold text-[#856E8E] hover:text-[#291036]"
              >
                Close
              </button>

              <button
                onClick={() => {
                  onSelectCompetitor(null);
                  onOpenBattlePlan(activeCompetitor.id, activeCompetitor.name);
                }}
                className="px-4 py-2 text-xs font-black rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] shadow-xs flex items-center gap-1.5 transition"
              >
                <Sparkles className="w-4 h-4 text-[#FF9BD3]" />
                Generate Deal Battle Plan with AI
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
