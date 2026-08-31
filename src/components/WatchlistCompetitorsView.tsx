import React, { useState } from 'react';
import { 
  Eye, 
  AlertTriangle, 
  Flame, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Filter, 
  ArrowUpRight, 
  Radio, 
  Clock, 
  Zap, 
  Building2, 
  Copy, 
  Check, 
  PlusCircle, 
  ChevronRight,
  TrendingUp,
  Cpu,
  ShoppingBag,
  Tv,
  Layers,
  HelpCircle,
  Loader2
} from 'lucide-react';
import { EmergingCompetitor, EmergingThreatLevel, EmergingCategory } from '../types';
import { EMERGING_COMPETITORS } from '../data/emergingCompetitors';

interface WatchlistCompetitorsViewProps {
  onOpenBattlePlan: (id: string, name: string) => void;
  onOpenIngestModal: () => void;
}

export const WatchlistCompetitorsView: React.FC<WatchlistCompetitorsViewProps> = ({
  onOpenBattlePlan,
  onOpenIngestModal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedThreatLevel, setSelectedThreatLevel] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeCompetitorModal, setActiveCompetitorModal] = useState<EmergingCompetitor | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Custom AI Evaluator state
  const [customStartupName, setCustomStartupName] = useState('');
  const [customStartupDesc, setCustomStartupDesc] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<any | null>(null);
  const [showAiEvaluatorModal, setShowAiEvaluatorModal] = useState(false);

  const categories: EmergingCategory[] = [
    'Retail Media CTV Expansion',
    'AI-Native Video & Media Automation',
    'Broadcaster & Telco In-House Tech',
    'Specialist & Vertical DSP',
    'Social / Commerce Video Convergers'
  ];

  const threatLevels: EmergingThreatLevel[] = [
    'HIGH THREAT',
    'MODERATE WATCH',
    'EMERGING HORIZON',
    'NICHE DISRUPTOR'
  ];

  const filteredCompetitors = EMERGING_COMPETITORS.filter(c => {
    const matchesSearch = 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.whyWatch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.disruptionAngle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesThreat = selectedThreatLevel === 'ALL' || c.threatLevel === selectedThreatLevel;
    const matchesCategory = selectedCategory === 'ALL' || c.category === selectedCategory;
    return matchesSearch && matchesThreat && matchesCategory;
  });

  const highThreatCount = EMERGING_COMPETITORS.filter(c => c.threatLevel === 'HIGH THREAT').length;
  const moderateCount = EMERGING_COMPETITORS.filter(c => c.threatLevel === 'MODERATE WATCH').length;

  const handleCopyDefense = (comp: EmergingCompetitor) => {
    const text = `Potential Competitor: ${comp.name}\nThreat Level: ${comp.threatLevel}\nWhy Watch: ${comp.whyWatch}\nMadhive Moat Defense: ${comp.madhiveMoatDefense}`;
    navigator.clipboard.writeText(text);
    setCopiedId(comp.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleEvaluateCustomThreat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customStartupName.trim()) return;
    setIsEvaluating(true);
    try {
      const res = await fetch('/api/ci/generate-battle-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          competitorName: customStartupName,
          prospectVertical: 'Local & Regional Advertisers',
          specificObjection: customStartupDesc || 'Emerging market entrant targeting local CTV budgets',
          additionalContext: 'Evaluate this potential new competitor against Madhive core moats (Made for local $5k min, 100% fraud free guarantee, Maverick AI, pitch-to-pay broadcast workflow, unconflicted scale).'
        })
      });
      if (res.ok) {
        const data = await res.json();
        setEvalResult(data.battlePlan);
      }
    } catch (err) {
      console.error('Threat evaluation error:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const getThreatBadge = (level: EmergingThreatLevel) => {
    switch (level) {
      case 'HIGH THREAT':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-100 text-red-800 border border-red-200 text-xs font-black uppercase tracking-wide">
            <Flame className="w-3.5 h-3.5 text-red-600 fill-red-600" />
            High Threat
          </span>
        );
      case 'MODERATE WATCH':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold uppercase tracking-wide">
            <Eye className="w-3.5 h-3.5 text-amber-600" />
            Moderate Watch
          </span>
        );
      case 'EMERGING HORIZON':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 border border-purple-200 text-xs font-bold uppercase tracking-wide">
            <Clock className="w-3.5 h-3.5 text-purple-600" />
            Horizon
          </span>
        );
      case 'NICHE DISRUPTOR':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold uppercase tracking-wide">
            <Zap className="w-3.5 h-3.5 text-blue-600" />
            Niche Disruptor
          </span>
        );
    }
  };

  const getCategoryIcon = (category: EmergingCategory) => {
    switch (category) {
      case 'Retail Media CTV Expansion':
        return <ShoppingBag className="w-4 h-4 text-[#FF9BD3]" />;
      case 'AI-Native Video & Media Automation':
        return <Cpu className="w-4 h-4 text-indigo-500" />;
      case 'Broadcaster & Telco In-House Tech':
        return <Tv className="w-4 h-4 text-emerald-600" />;
      case 'Specialist & Vertical DSP':
        return <Layers className="w-4 h-4 text-amber-600" />;
      default:
        return <Zap className="w-4 h-4 text-purple-600" />;
    }
  };

  return (
    <div className="space-y-6 text-[#291036]">
      {/* Top Banner - Bento Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EEDEEB] shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#FF9BD3]/15 via-transparent to-transparent rounded-full pointer-events-none -mr-16 -mt-16"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="p-2 rounded-2xl bg-[#291036] text-[#FF9BD3] shadow-md shadow-[#291036]/10">
                <Eye className="w-5 h-5 text-[#FF9BD3]" />
              </span>
              <span className="bg-[#FF9BD3] text-[#291036] px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider">
                WATCHLIST RADAR
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#291036]">
                Potential Competitors to Watch Out For
              </h2>
            </div>
            <p className="text-sm text-[#5A4363] leading-relaxed">
              Continuous intelligence on nascent CTV players, retail media giants (Walmart, Instacart), AI-native ad generators (Waymark), and in-house broadcaster platforms attempting to penetrate Madhive's local market territory.
            </p>
          </div>

          {/* Quick Metrics & Custom AI Evaluator Trigger */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EFE4EE] text-center min-w-[110px] shadow-xs">
              <span className="text-[11px] text-[#856E8E] uppercase font-bold tracking-wider block mb-0.5">
                High Threats
              </span>
              <span className="text-2xl font-black text-red-600 font-mono">{highThreatCount}</span>
            </div>

            <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EFE4EE] text-center min-w-[110px] shadow-xs">
              <span className="text-[11px] text-[#856E8E] uppercase font-bold tracking-wider block mb-0.5">
                Total Watched
              </span>
              <span className="text-2xl font-black text-[#291036] font-mono">{EMERGING_COMPETITORS.length}</span>
            </div>

            <button
              onClick={() => setShowAiEvaluatorModal(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] text-xs font-extrabold shadow-md shadow-[#291036]/15 transition active:scale-95 ml-auto lg:ml-0"
            >
              <Sparkles className="w-4 h-4 text-[#FF9BD3]" />
              <span>Evaluate New Entrant (AI)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] p-4 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#856E8E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search potential competitors, disruption angles, or retail media networks..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAF6F8] border border-[#EFE4EE] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#FF9BD3] focus:ring-1 focus:ring-[#FF9BD3] transition text-xs font-medium"
            />
          </div>

          {/* Threat Filter Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-[#5A4363] font-bold whitespace-nowrap">Threat Level:</span>
            <select
              value={selectedThreatLevel}
              onChange={(e) => setSelectedThreatLevel(e.target.value)}
              className="bg-[#FAF6F8] border border-[#EFE4EE] rounded-xl px-3 py-2 text-[#291036] font-bold text-xs focus:outline-none focus:border-[#FF9BD3]"
            >
              <option value="ALL">All Threat Levels ({EMERGING_COMPETITORS.length})</option>
              {threatLevels.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Ingest Field Signal Button */}
          <button
            onClick={onOpenIngestModal}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6F8] hover:bg-[#F3EBF2] border border-[#EEDEEB] text-xs font-bold text-[#291036] hover:text-[#291036] transition"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#FF9BD3]" />
            <span>Submit Watch Signal</span>
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-0.5 scrollbar-none text-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#856E8E] whitespace-nowrap">
            Category:
          </span>
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap ${
              selectedCategory === 'ALL'
                ? 'bg-[#291036] text-[#FDFCFA] shadow-xs'
                : 'bg-[#FAF6F8] text-[#5A4363] hover:bg-[#F3EBF2] border border-[#EFE4EE]'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === cat
                  ? 'bg-[#291036] text-[#FDFCFA] shadow-xs'
                  : 'bg-[#FAF6F8] text-[#5A4363] hover:bg-[#F3EBF2] border border-[#EFE4EE]'
              }`}
            >
              {getCategoryIcon(cat)}
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Potential Competitors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredCompetitors.map((comp) => {
          return (
            <div
              key={comp.id}
              className="bg-white rounded-3xl border border-[#EEDEEB] hover:border-[#FF9BD3] transition-all duration-200 shadow-sm hover:shadow-md p-6 flex flex-col justify-between space-y-5 group relative"
            >
              <div className="space-y-4">
                {/* Header Row: Threat Badge & Category */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    {getThreatBadge(comp.threatLevel)}
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A4363] bg-[#FAF6F8] border border-[#EFE4EE] px-2.5 py-1 rounded-full">
                      {getCategoryIcon(comp.category)}
                      {comp.category}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-[#856E8E] font-semibold bg-[#FAF6F8] px-2.5 py-0.5 rounded-md border border-[#EFE4EE]">
                    {comp.estimatedTimelineToThreat}
                  </span>
                </div>

                {/* Company Name & Tagline */}
                <div>
                  <h3 className="text-xl font-black tracking-tight text-[#291036] group-hover:text-[#291036] transition flex items-center gap-2">
                    <span>{comp.name}</span>
                  </h3>
                  <p className="text-xs font-semibold text-[#856E8E] mt-0.5">
                    {comp.tagline}
                  </p>
                </div>

                {/* Why Madhive Must Watch Callout */}
                <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EFE4EE] space-y-1.5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#291036] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                    Why Watch in 2026:
                  </span>
                  <p className="text-xs text-[#291036] leading-relaxed font-medium">
                    {comp.whyWatch}
                  </p>
                </div>

                {/* Disruption Angle & Backers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white rounded-xl p-3 border border-[#EFE4EE]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#856E8E] block mb-0.5">
                      Disruption Angle
                    </span>
                    <p className="text-xs text-[#5A4363] font-medium leading-snug">
                      {comp.disruptionAngle}
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-3 border border-[#EFE4EE]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#856E8E] block mb-0.5">
                      Backers / Parent Entity
                    </span>
                    <p className="text-xs font-bold text-[#291036]">
                      {comp.backersOrParent}
                    </p>
                    {comp.estimatedReachOrScale && (
                      <span className="text-[11px] text-[#856E8E] block mt-0.5">
                        Scale: {comp.estimatedReachOrScale}
                      </span>
                    )}
                  </div>
                </div>

                {/* Strengths & Vulnerabilities */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Key Capabilities:
                    </span>
                    <ul className="space-y-1 text-[11px] text-[#5A4363]">
                      {comp.keyStrengths.map((str, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-emerald-500 font-bold">•</span>
                          <span>{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-red-700 uppercase tracking-wider flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5 text-red-500" />
                      Vulnerabilities vs. Madhive:
                    </span>
                    <ul className="space-y-1 text-[11px] text-[#5A4363]">
                      {comp.keyVulnerabilities.map((vul, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-red-500 font-bold">•</span>
                          <span>{vul}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Madhive Moat Defense Box */}
                <div className="bg-[#FFF5FA] rounded-2xl p-4 border border-[#FF9BD3]/40 space-y-1">
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#291036] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF9BD3]"></span>
                    Madhive Moat & Winning Posture:
                  </span>
                  <p className="text-xs text-[#291036] font-semibold leading-relaxed">
                    {comp.madhiveMoatDefense}
                  </p>
                </div>

                {/* Trigger Milestones */}
                <div className="text-[11px] text-[#856E8E] flex items-center gap-2 pt-1">
                  <span className="font-bold text-[#5A4363] uppercase text-[10px]">Watch Trigger:</span>
                  <span className="italic truncate">{comp.triggerMilestones[0]}</span>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="pt-4 border-t border-[#EFE4EE] flex items-center justify-between gap-3 text-xs">
                <button
                  onClick={() => handleCopyDefense(comp)}
                  className="text-[#5A4363] hover:text-[#291036] font-bold flex items-center gap-1.5 transition"
                >
                  {copiedId === comp.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied Moat!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#856E8E]" />
                      <span>Copy Moat Talktrack</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveCompetitorModal(comp)}
                    className="px-3 py-1.5 rounded-xl bg-[#FAF6F8] hover:bg-[#F3EBF2] text-[#291036] font-bold border border-[#EEDEEB] transition text-xs"
                  >
                    Full Profile
                  </button>

                  <button
                    onClick={() => onOpenBattlePlan(comp.id, comp.name)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] font-extrabold shadow-sm transition active:scale-95 text-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FF9BD3]" />
                    <span>AI Kill Strategy</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Modal for Emerging Competitor Details */}
      {activeCompetitorModal && (
        <div className="fixed inset-0 bg-[#291036]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-[#EEDEEB] shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 my-auto text-[#291036]">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFE4EE]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {getThreatBadge(activeCompetitorModal.threatLevel)}
                  <span className="text-xs font-bold text-[#856E8E] bg-[#FAF6F8] px-2.5 py-0.5 rounded-md border border-[#EFE4EE]">
                    {activeCompetitorModal.category}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-[#291036]">{activeCompetitorModal.name}</h3>
                <p className="text-xs text-[#856E8E] font-medium">{activeCompetitorModal.tagline}</p>
              </div>
              <button
                onClick={() => setActiveCompetitorModal(null)}
                className="p-2 rounded-xl text-[#856E8E] hover:text-[#291036] hover:bg-[#FAF6F8] transition"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[11px] uppercase font-bold text-[#856E8E] block mb-1">Company Overview:</span>
                <p className="text-[#5A4363] leading-relaxed text-sm">{activeCompetitorModal.overview}</p>
              </div>

              <div className="bg-[#FAF6F8] p-4 rounded-2xl border border-[#EFE4EE] space-y-2">
                <span className="text-[11px] uppercase font-bold text-amber-700 block">Why Madhive Must Watch in 2026:</span>
                <p className="text-[#291036] leading-relaxed font-semibold">{activeCompetitorModal.whyWatch}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 space-y-1">
                  <span className="font-bold text-emerald-800 text-xs">Key Advantages:</span>
                  <ul className="space-y-1 text-[11px] text-emerald-900">
                    {activeCompetitorModal.keyStrengths.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-red-50 p-3 rounded-xl border border-red-100 space-y-1">
                  <span className="font-bold text-red-800 text-xs">Key Vulnerabilities:</span>
                  <ul className="space-y-1 text-[11px] text-red-900">
                    {activeCompetitorModal.keyVulnerabilities.map((v, i) => (
                      <li key={i}>• {v}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <span className="text-[11px] uppercase font-bold text-[#856E8E] block mb-1">Trigger Milestones to Escalate to Core Set:</span>
                <ul className="space-y-1 text-xs text-[#5A4363]">
                  {activeCompetitorModal.triggerMilestones.map((m, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFF5FA] p-4 rounded-2xl border border-[#FF9BD3]/40 space-y-1">
                <span className="text-[11px] uppercase font-black text-[#291036] block">Madhive Winning Moat Defense:</span>
                <p className="text-xs text-[#291036] font-bold leading-relaxed">{activeCompetitorModal.madhiveMoatDefense}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#EFE4EE]">
              <button
                onClick={() => handleCopyDefense(activeCompetitorModal)}
                className="px-4 py-2 text-xs font-bold text-[#5A4363] hover:text-[#291036]"
              >
                Copy Strategic Brief
              </button>
              <button
                onClick={() => {
                  onOpenBattlePlan(activeCompetitorModal.id, activeCompetitorModal.name);
                  setActiveCompetitorModal(null);
                }}
                className="px-5 py-2.5 rounded-2xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] font-extrabold text-xs flex items-center gap-2 shadow-md"
              >
                <Sparkles className="w-4 h-4 text-[#FF9BD3]" />
                Generate AI Battle Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Evaluator Modal for Unlisted Startups */}
      {showAiEvaluatorModal && (
        <div className="fixed inset-0 bg-[#291036]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-[#EEDEEB] shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-5 my-auto text-[#291036]">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#EFE4EE]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-xl bg-[#291036] text-[#FF9BD3]">
                    <Sparkles className="w-4 h-4 text-[#FF9BD3]" />
                  </span>
                  <h3 className="text-xl font-black text-[#291036]">AI Potential Competitor Evaluator</h3>
                </div>
                <p className="text-xs text-[#5A4363]">
                  Heard about a new adtech startup, AI video tool, or retail media network in the field? Evaluate its threat posture against Madhive instantly.
                </p>
              </div>
              <button
                onClick={() => {
                  setShowAiEvaluatorModal(false);
                  setEvalResult(null);
                }}
                className="text-[#856E8E] hover:text-[#291036]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleEvaluateCustomThreat} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#291036] font-bold mb-1">Company / Startup Name</label>
                <input
                  type="text"
                  required
                  value={customStartupName}
                  onChange={(e) => setCustomStartupName(e.target.value)}
                  placeholder="e.g. Creatify AI, CommerceTV, Vevo Self-Serve, Anvil DSP"
                  className="w-full p-3 bg-[#FAF6F8] border border-[#EFE4EE] rounded-xl text-[#291036] font-bold focus:outline-none focus:border-[#FF9BD3]"
                />
              </div>

              <div>
                <label className="block text-[#291036] font-bold mb-1">
                  What are they claiming or building? (Context from client or RFP)
                </label>
                <textarea
                  rows={3}
                  value={customStartupDesc}
                  onChange={(e) => setCustomStartupDesc(e.target.value)}
                  placeholder="e.g. They claim to offer AI auto-generated video commercials with direct self-serve CTV media placement for under $1,000/mo."
                  className="w-full p-3 bg-[#FAF6F8] border border-[#EFE4EE] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#FF9BD3]"
                />
              </div>

              <button
                type="submit"
                disabled={isEvaluating || !customStartupName.trim()}
                className="w-full py-3 rounded-2xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] font-extrabold flex items-center justify-center gap-2 shadow-md disabled:opacity-50 transition"
              >
                {isEvaluating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#FF9BD3]" />
                    <span>Evaluating Threat via Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#FF9BD3]" />
                    <span>Assess Threat & Generate Madhive Moat</span>
                  </>
                )}
              </button>
            </form>

            {evalResult && (
              <div className="bg-[#FAF6F8] p-5 rounded-2xl border border-[#EFE4EE] space-y-3 text-xs animate-in fade-in">
                <div>
                  <span className="text-[11px] uppercase font-black text-[#FF9BD3] bg-[#291036] px-2 py-0.5 rounded-md inline-block mb-1">
                    AI Strategic Assessment
                  </span>
                  <p className="font-bold text-[#291036] text-sm leading-snug">{evalResult.winAngle || evalResult.executiveSummary}</p>
                </div>

                {evalResult.counterScript && (
                  <div className="bg-white p-3.5 rounded-xl border border-[#EFE4EE] space-y-1">
                    <span className="font-bold text-red-600 block">Immediate Sales Counter-Track:</span>
                    <p className="text-[#5A4363] leading-relaxed italic">{evalResult.counterScript}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
