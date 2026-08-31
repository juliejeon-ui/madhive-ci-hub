import React, { useState, useMemo } from 'react';
import { 
  Layers, 
  Check, 
  X, 
  Minus, 
  Sparkles, 
  Search, 
  Filter, 
  Info,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Building2
} from 'lucide-react';
import { PARITY_FEATURES } from '../data/parity';
import { COMPETITORS } from '../data/competitors';

interface FeatureParityMatrixProps {
  onSelectCompetitor: (competitorId: string) => void;
}

export const FeatureParityMatrix: React.FC<FeatureParityMatrixProps> = ({ onSelectCompetitor }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedTier, setSelectedTier] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompetitorsToCompare, setSelectedCompetitorsToCompare] = useState<string[]>([
    'ttd',
    'groundtruth',
    'locality',
    'simplifi',
    'mntn',
  ]);

  const categories = useMemo(() => {
    return Array.from(new Set(PARITY_FEATURES.map((f) => f.category)));
  }, []);

  const filteredFeatures = useMemo(() => {
    return PARITY_FEATURES.filter((feat) => {
      const matchCat = selectedCategory === 'ALL' || feat.category === selectedCategory;
      const matchSearch =
        searchQuery === '' ||
        feat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        feat.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const displayedCompetitors = useMemo(() => {
    return COMPETITORS.filter((c) => {
      const matchTier = selectedTier === 'ALL' || c.tier === selectedTier;
      const matchSelected = selectedCompetitorsToCompare.includes(c.id);
      return matchTier && matchSelected;
    });
  }, [selectedTier, selectedCompetitorsToCompare]);

  const toggleCompetitorInCompare = (id: string) => {
    if (selectedCompetitorsToCompare.includes(id)) {
      if (selectedCompetitorsToCompare.length > 1) {
        setSelectedCompetitorsToCompare(selectedCompetitorsToCompare.filter((c) => c !== id));
      }
    } else {
      setSelectedCompetitorsToCompare([...selectedCompetitorsToCompare, id]);
    }
  };

  const renderStatusCell = (value: boolean | 'Partial' | 'Beta' | undefined) => {
    if (value === true) {
      return (
        <span className="inline-flex items-center gap-1 text-emerald-800 font-bold text-xs bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
          <Check className="w-3.5 h-3.5" /> YES
        </span>
      );
    }
    if (value === false) {
      return (
        <span className="inline-flex items-center gap-1 text-red-700 font-bold text-xs bg-red-50 px-2 py-0.5 rounded-lg border border-red-200">
          <X className="w-3.5 h-3.5" /> NO
        </span>
      );
    }
    if (value === 'Partial') {
      return (
        <span className="inline-flex items-center gap-1 text-amber-800 font-bold text-xs bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
          <Minus className="w-3.5 h-3.5" /> Partial
        </span>
      );
    }
    if (value === 'Beta') {
      return (
        <span className="inline-flex items-center gap-1 text-[#291036] font-bold text-xs bg-[#FFF5FA] px-2 py-0.5 rounded-lg border border-[#FF9BD3]/40">
          <Sparkles className="w-3 h-3 text-[#291036]" /> Beta
        </span>
      );
    }
    return <span className="text-[#856E8E] text-xs italic">Unverified</span>;
  };

  return (
    <div className="space-y-6 text-[#291036]">
      {/* Banner */}
      <div className="bg-white text-[#291036] rounded-2xl p-6 border border-[#EEDEEB] shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-[#FFF5FA] text-[#291036] border border-[#FF9BD3]/40">
                <Layers className="w-5 h-5 text-[#291036]" />
              </span>
              <h2 className="text-xl font-black tracking-tight text-[#291036]">Live Feature Parity Matrix</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5A4363] max-w-2xl font-medium">
              Real-time competitive capability checklist across Platform Architecture, AI & Bidding, Attribution, Inventory, and Enterprise Operations.
            </p>
          </div>

          <div className="text-xs text-[#5A4363] bg-[#FAF6F8] p-3.5 rounded-2xl border border-[#EEDEEB]">
            <span className="font-black text-[#291036] block mb-0.5">Madhive Dominance:</span>
            <span className="text-[#856E8E]">100% Fraud-Free Guarantee, Native Linear ACR Overlap & Pitch-to-Pay workflow.</span>
          </div>
        </div>
      </div>

      {/* Selector Strip: Competitors to compare */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
          <span className="font-black text-[#856E8E] uppercase tracking-wider text-[11px]">
            Select Competitors to Compare in Matrix ({selectedCompetitorsToCompare.length} active):
          </span>
          <button
            onClick={() => setSelectedCompetitorsToCompare(COMPETITORS.map((c) => c.id))}
            className="text-[#291036] font-bold hover:underline transition"
          >
            Select All 17
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {COMPETITORS.map((c) => {
            const isSelected = selectedCompetitorsToCompare.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => toggleCompetitorInCompare(c.id)}
                className={`text-xs px-3 py-1.5 rounded-xl border font-semibold transition flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#291036] text-[#FDFCFA] border-[#291036] font-black shadow-xs'
                    : 'bg-[#FAF6F8] text-[#5A4363] border-[#EEDEEB] hover:bg-[#F3EBF2] hover:text-[#291036]'
                }`}
              >
                {isSelected ? <Check className="w-3 h-3 text-[#FF9BD3]" /> : <Plus className="w-3 h-3 text-[#856E8E]" />}
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Row */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] p-4 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-[#856E8E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search capabilities or descriptions..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl text-[#291036] placeholder-[#856E8E] focus:outline-none focus:border-[#291036]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[#856E8E] font-semibold">Category:</span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#FAF6F8] border border-[#EEDEEB] rounded-xl px-3 py-2 font-semibold text-[#5A4363] focus:outline-none focus:border-[#291036]"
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

      {/* Matrix Table */}
      <div className="bg-white rounded-2xl border border-[#EEDEEB] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#FAF6F8] text-[#5A4363]">
              <tr>
                <th className="py-3.5 px-4 font-black uppercase tracking-wider sticky left-0 bg-[#FAF6F8] z-20 min-w-[240px] border-r border-[#EEDEEB] text-[11px]">
                  Feature / Capability
                </th>
                <th className="py-3.5 px-4 font-black uppercase tracking-wider bg-[#291036] text-[#FF9BD3] min-w-[170px] border-r border-[#291036] text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF9BD3] animate-pulse"></span>
                    <span>Madhive (Us)</span>
                  </div>
                </th>
                {displayedCompetitors.map((comp) => (
                  <th
                    key={comp.id}
                    className="py-3.5 px-4 font-black uppercase tracking-wider min-w-[150px] border-r border-[#EEDEEB] text-[11px] text-[#856E8E]"
                  >
                    <button
                      onClick={() => onSelectCompetitor(comp.id)}
                      className="hover:text-[#291036] text-left underline"
                    >
                      {comp.shortName}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE4EE] bg-white">
              {filteredFeatures.map((feat, idx) => (
                <tr key={feat.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF6F8]'}>
                  {/* Feature description */}
                  <td className="py-3 px-4 sticky left-0 bg-white z-10 border-r border-[#EEDEEB]">
                    <div className="font-bold text-[#291036] text-xs">{feat.name}</div>
                    <div className="text-[11px] text-[#856E8E] mt-0.5 line-clamp-1">{feat.description}</div>
                    <span className="text-[10px] uppercase font-bold text-[#291036] bg-[#FAF6F8] border border-[#EEDEEB] px-1.5 py-0.5 rounded-md mt-1 inline-block">
                      {feat.category}
                    </span>
                  </td>

                  {/* Madhive Cell */}
                  <td className="py-3 px-4 bg-[#FFF5FA] border-r border-[#EEDEEB] font-bold text-[#291036]">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#291036] text-[#FF9BD3] border border-[#291036] text-xs shadow-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {feat.madhiveStatus}
                    </span>
                  </td>

                  {/* Competitor Cells */}
                  {displayedCompetitors.map((comp) => {
                    const val = comp.featureParity[feat.id];
                    return (
                      <td key={comp.id} className="py-3 px-4 border-r border-[#EFE4EE] whitespace-nowrap">
                        {renderStatusCell(val)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

function Plus(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
