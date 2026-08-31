import React, { useState, useMemo } from 'react';
import { 
  ShieldAlert, 
  Search, 
  Copy, 
  Check, 
  Building2, 
  Sparkles, 
  ExternalLink, 
  HelpCircle,
  Flame,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { LANDMINE_LIBRARY, LandmineDetailedItem } from '../data/landmines';
import { COMPETITORS } from '../data/competitors';

interface LandmineLibraryProps {
  onSelectCompetitor: (competitorId: string) => void;
}

export const LandmineLibrary: React.FC<LandmineLibraryProps> = ({ onSelectCompetitor }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompetitor, setSelectedCompetitor] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [testedQuestions, setTestedQuestions] = useState<Record<string, boolean>>({
    'lm-loc-1': true,
    'lm-sim-1': true,
    'lm-ttd-1': true,
  });

  const categories = [
    'Platform Architecture',
    'Channel Conflict',
    'Pricing & Minimums',
    'Attribution & Measurement',
    'AI & Automation',
    'Creative Quality',
  ];

  const filteredLandmines = useMemo(() => {
    return LANDMINE_LIBRARY.filter((lm) => {
      const matchesSearch =
        searchQuery === '' ||
        lm.competitorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lm.discoveryQuestion.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lm.whyItWorks.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lm.madhiveCounterPunch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lm.situation.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCompetitor = selectedCompetitor === 'ALL' || lm.competitorId === selectedCompetitor;
      const matchesCategory = selectedCategory === 'ALL' || lm.category === selectedCategory;

      return matchesSearch && matchesCompetitor && matchesCategory;
    });
  }, [searchQuery, selectedCompetitor, selectedCategory]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const toggleTested = (id: string) => {
    setTestedQuestions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="space-y-6 text-[#291036]">
      {/* Overview Banner */}
      <div className="bg-white text-[#291036] rounded-2xl p-6 border border-[#EEDEEB] shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1.5 rounded-xl bg-[#FFF5FA] border border-[#FF9BD3]/40 text-[#291036]">
                <ShieldAlert className="w-5 h-5 text-[#291036]" />
              </span>
              <h2 className="text-xl font-black tracking-tight text-[#291036]">The "Landmine" Discovery Library</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5A4363] max-w-2xl font-medium">
              Calculated discovery questions for sales reps to ask prospects during live calls. These questions expose competitor architectural flaws, faux automation, channel conflict, and hidden fees without making Madhive sound defensive.
            </p>
          </div>

          <div className="bg-[#FAF6F8] rounded-2xl p-4 border border-[#EEDEEB] text-xs space-y-1.5 shrink-0">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#856E8E] font-medium">Total Landmines:</span>
              <span className="font-bold text-[#291036]">{LANDMINE_LIBRARY.length} Tactical Traps</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#856E8E] font-medium">Field Tested:</span>
              <span className="font-bold text-emerald-700">{Object.values(testedQuestions).filter(Boolean).length} Validated</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#856E8E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by objection scenario, competitor name, or keyword..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#FAF6F8] border border-[#EEDEEB] text-[#291036] rounded-xl placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={selectedCompetitor}
              onChange={(e) => setSelectedCompetitor(e.target.value)}
              className="bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl px-3 py-2 text-xs font-semibold text-[#5A4363] focus:outline-none focus:border-[#291036]"
            >
              <option value="ALL">All Competitors</option>
              {COMPETITORS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl px-3 py-2 text-xs font-semibold text-[#5A4363] focus:outline-none focus:border-[#291036]"
            >
              <option value="ALL">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Landmine Question Cards - Bento Grid */}
      <div className="grid grid-cols-1 gap-5">
        {filteredLandmines.map((lm) => {
          const isCopied = copiedId === lm.id;
          const isTested = !!testedQuestions[lm.id];

          return (
            <div
              key={lm.id}
              id={`landmine-card-${lm.id}`}
              className="bg-white rounded-2xl border border-[#EEDEEB] hover:border-[#291036]/40 transition shadow-xs hover:shadow-md p-5 sm:p-6 space-y-4"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => onSelectCompetitor(lm.competitorId)}
                    className="px-2.5 py-1 rounded-lg bg-[#FAF6F8] text-[#291036] hover:bg-[#F3EBF2] border border-[#EEDEEB] transition text-xs font-bold flex items-center gap-1.5"
                  >
                    <Building2 className="w-3.5 h-3.5 text-[#291036]" />
                    <span>{lm.competitorName}</span>
                  </button>

                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF6F8] text-[#5A4363] font-semibold border border-[#EEDEEB]">
                    {lm.category}
                  </span>

                  <span className="text-[11px] font-mono text-[#856E8E]">
                    Slide #{lm.deckSlideRef} Reference
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleTested(lm.id)}
                    className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition flex items-center gap-1 ${
                      isTested
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200 font-bold'
                        : 'bg-[#FAF6F8] text-[#856E8E] border-[#EEDEEB] hover:bg-[#F3EBF2]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isTested ? 'Tested in Field' : 'Mark as Tested'}
                  </button>

                  <button
                    onClick={() => handleCopy(lm.id, lm.discoveryQuestion)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl bg-[#291036] hover:bg-[#3d1a50] text-[#FDFCFA] shadow-xs transition"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#FF9BD3]" />
                        <span className="text-[#FF9BD3]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Question</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Deal Situation Context */}
              <div className="text-xs text-[#5A4363] italic bg-[#FAF6F8] px-4 py-2.5 rounded-xl border border-[#EEDEEB]">
                <span className="font-bold text-[#291036]">When to Deploy: </span>
                {lm.situation}
              </div>

              {/* The Discovery Question (Hero Bento Box) */}
              <div className="bg-[#FAF6F8] border border-[#EEDEEB] border-l-4 border-l-[#291036] p-4 rounded-r-2xl">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#291036] block mb-1">
                  Piercing Discovery Question (Ask Prospect):
                </span>
                <p className="text-sm sm:text-base font-black text-[#291036] leading-snug">
                  {lm.discoveryQuestion}
                </p>
              </div>

              {/* 3-Part Playbook Breakdown - Bento Compartments */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {/* 1. Why it works */}
                <div className="bg-red-50/50 rounded-xl p-3.5 border border-red-200">
                  <span className="font-black text-red-800 block mb-1 flex items-center gap-1 text-[11px] uppercase tracking-wider">
                    <Flame className="w-3.5 h-3.5 text-red-600" />
                    1. Why It Exposes Them
                  </span>
                  <p className="text-[#5A4363] text-[11px] leading-relaxed font-medium">{lm.whyItWorks}</p>
                </div>

                {/* 2. Expected Defense */}
                <div className="bg-amber-50/50 rounded-xl p-3.5 border border-amber-200">
                  <span className="font-black text-amber-800 block mb-1 flex items-center gap-1 text-[11px] uppercase tracking-wider">
                    <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                    2. Expected Competitor Defense
                  </span>
                  <p className="text-[#5A4363] text-[11px] leading-relaxed italic">{lm.expectedCompetitorResponse}</p>
                </div>

                {/* 3. The Counter Punch */}
                <div className="bg-emerald-50/50 rounded-xl p-3.5 border border-emerald-200">
                  <span className="font-black text-emerald-800 block mb-1 flex items-center gap-1 text-[11px] uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    3. The Madhive Counter-Punch
                  </span>
                  <p className="text-[#5A4363] text-[11px] leading-relaxed font-semibold">{lm.madhiveCounterPunch}</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-[#EFE4EE]">
                <span className="text-[11px] text-[#856E8E] font-bold">Keywords:</span>
                {lm.tags.map((t) => (
                  <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-[#FAF6F8] text-[#5A4363] border border-[#EEDEEB] font-semibold">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
